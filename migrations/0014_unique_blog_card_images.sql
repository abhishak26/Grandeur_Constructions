update blog_posts
set featured_image = case slug
  when 'apply-for-patta-chitta-online-tamil-nadu' then 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=82'
  when 'construction-cost-chennai-per-square-feet-2026' then 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=82'
  when 'plinth-area-vs-carpet-area-building-construction' then 'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1400&q=82'
  when 'west-facing-house-vastu-guide-plans-benefits-tips' then 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=82'
  when 'difference-between-upvc-and-pvc-modern-homes' then 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=82'
  when 'national-building-code-meaning-purpose-importance' then 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=82'
  when 'nri-guide-planning-a-home-in-chennai-from-abroad' then 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=82'
  when 'planning-a-building-site-in-chennai' then 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=82'
  when 'natural-lighting-ideas-for-compact-homes' then 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=82'
  when 'what-to-prepare-before-building-a-home' then 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=82'
  when 'choosing-materials-that-age-well' then 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=82'
  when 'first-home-buyer-document-checklist-tamil-nadu' then 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=82'
  when 'chennai-building-permission-checklist-homeowners' then 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?auto=format&fit=crop&w=1400&q=82'
  when 'how-to-check-a-tamil-nadu-rera-project' then 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1400&q=82'
  when 'construction-contract-scope-and-payment-stages' then 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=82'
  when 'monsoon-ready-site-drainage-and-waterproofing-chennai' then 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=82'
  when 'vastu-preferences-and-ventilation-home-design' then 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=82'
  when 'compact-kitchen-layout-storage-and-workflow' then 'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1400&q=82'
  when 'choosing-low-maintenance-exterior-finishes' then 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=82'
  when 'home-construction-budget-contingency-planning' then 'https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=82'
  when 'remote-construction-progress-updates-for-nri-homeowners' then 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=82'
  when 'layered-lighting-guide-for-every-room' then 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1400&q=82'
  else featured_image
end,
updated_at = now()
where slug in (
  'apply-for-patta-chitta-online-tamil-nadu',
  'construction-cost-chennai-per-square-feet-2026',
  'plinth-area-vs-carpet-area-building-construction',
  'west-facing-house-vastu-guide-plans-benefits-tips',
  'difference-between-upvc-and-pvc-modern-homes',
  'national-building-code-meaning-purpose-importance',
  'nri-guide-planning-a-home-in-chennai-from-abroad',
  'planning-a-building-site-in-chennai',
  'natural-lighting-ideas-for-compact-homes',
  'what-to-prepare-before-building-a-home',
  'choosing-materials-that-age-well',
  'first-home-buyer-document-checklist-tamil-nadu',
  'chennai-building-permission-checklist-homeowners',
  'how-to-check-a-tamil-nadu-rera-project',
  'construction-contract-scope-and-payment-stages',
  'monsoon-ready-site-drainage-and-waterproofing-chennai',
  'vastu-preferences-and-ventilation-home-design',
  'compact-kitchen-layout-storage-and-workflow',
  'choosing-low-maintenance-exterior-finishes',
  'home-construction-budget-contingency-planning',
  'remote-construction-progress-updates-for-nri-homeowners',
  'layered-lighting-guide-for-every-room'
);
