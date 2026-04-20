import supplementsData from '../data/supplements.json';

export function getProductById(id) {
  return supplementsData.products.find(p => p.id === id);
}

export function getProductBySlug(slug) {
  return supplementsData.products.find(p => p.slug === slug);
}

export function searchProducts(query) {
  const q = query.toLowerCase();
  return supplementsData.products.filter(p => 
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.uses.toLowerCase().includes(q) ||
    p.benefits.some(b => b.toLowerCase().includes(q))
  );
}

export function getProductByCategory(category) {
  const categoryIds = supplementsData.categories[category];
  if (!categoryIds) return [];
  return supplementsData.products.filter(p => categoryIds.includes(p.id));
}

export function getProductsByPriceRange(min, max) {
  return supplementsData.products.filter(p => p.price >= min && p.price <= max);
}

export function getAllProducts() {
  return supplementsData.products;
}

export function getProductRecommendations(userNeeds) {
  const needs = userNeeds.toLowerCase();
  let recommendations = [];
  
  if (needs.includes('weight loss') || needs.includes('fat') || needs.includes('burn')) {
    recommendations = [...recommendations, ...getProductByCategory('weight_loss')];
  }
  if (needs.includes('energy') || needs.includes('tired') || needs.includes('fatigue')) {
    recommendations = [...recommendations, ...getProductByCategory('energy')];
  }
  if (needs.includes('skin') || needs.includes('hair') || needs.includes('nail') || needs.includes('beauty')) {
    recommendations = [...recommendations, ...getProductByCategory('beauty')];
  }
  if (needs.includes('digestion') || needs.includes('bloating') || needs.includes('gut')) {
    recommendations = [...recommendations, ...getProductByCategory('digestive_health')];
  }
  if (needs.includes('heart') || needs.includes('cholesterol')) {
    recommendations = [...recommendations, ...getProductByCategory('heart_health')];
  }
  if (needs.includes('brain') || needs.includes('focus') || needs.includes('memory')) {
    recommendations = [...recommendations, ...getProductByCategory('brain_health')];
  }
  if (needs.includes('sleep') || needs.includes('relax')) {
    recommendations.push(...supplementsData.products.filter(p => 
      p.name.toLowerCase().includes('sleep') || p.name.toLowerCase().includes('magnesium')
    ));
  }
  if (needs.includes('anti-aging') || needs.includes('aging')) {
    recommendations = [...recommendations, ...getProductByCategory('anti_aging')];
  }
  
  const unique = [...new Map(recommendations.map(p => [p.id, p])).values()];
  return unique;
}

export function formatProductInfo(product) {
  if (!product) return '';
  
  let info = `${product.name} - $${product.price}`;
  if (product.originalPrice) {
    info += ` (was $${product.originalPrice})`;
  }
  info += `. ${product.description}. Uses: ${product.uses}. Benefits: ${product.benefits.join(', ')}. How to use: ${product.howToUse}`;
  if (product.warnings) {
    info += `. Warning: ${product.warnings}`;
  }
  return info;
}

export function getStoreInfo() {
  return {
    name: supplementsData.store,
    lastUpdated: supplementsData.lastUpdated,
    totalProducts: supplementsData.products.length
  };
}