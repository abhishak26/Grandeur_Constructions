alter table blog_posts
  add column if not exists is_featured boolean not null default false,
  add column if not exists is_most_read boolean not null default false,
  add column if not exists views integer not null default 0;

alter table enquiries
  add column if not exists source text not null default 'website',
  add column if not exists whatsapp_updates boolean not null default false;

insert into blog_categories (id, slug, name) values
  ('cat-home-buying', 'home-buying-process', 'Home Buying Process'),
  ('cat-construction-vastu', 'construction-vastu', 'Construction & Vastu'),
  ('cat-home-decor', 'home-decor', 'Home Decor'),
  ('cat-industry-trends', 'industry-trends', 'Industry Trends'),
  ('cat-chennai-spotlight', 'chennai-spotlight', 'Chennai Spotlight'),
  ('cat-nri-corner', 'nri-corner', 'NRI Corner')
on conflict (id) do nothing;

update blog_posts
set category_id = 'cat-home-buying'
where category_id = 'cat-guides';

update blog_posts
set category_id = 'cat-home-decor'
where category_id = 'cat-studio';

delete from blog_categories where id in ('cat-guides', 'cat-studio');

insert into blog_posts (
  id, slug, title, excerpt, content, category_id, featured_image, status,
  published_at, seo_title, seo_description, is_featured, is_most_read, views
) values
  (
    'post-patta-chitta-2026',
    'apply-for-patta-chitta-online-tamil-nadu',
    'How to Apply for Patta Chitta Online in Tamil Nadu: A Simple Process',
    'A clear starting guide to checking land records online and preparing the details you may need.',
    $body$## Start with the right land details
Before you begin, keep the district, taluk, village and survey or subdivision number available. The details should match the property documents as closely as possible.

## Check the official portal
Use the Tamil Nadu e-Services land-records portal to view the available Patta or Chitta record. Enter the requested location and survey details, then review the returned record carefully.

- Compare the owner and survey details with your documents.
- Save a copy of the result for your records.
- Ask the local revenue office about corrections or discrepancies.

Online records are a useful first check, but they do not replace legal due diligence or a review by a qualified professional.$body$,
    'cat-home-buying', '/media/design.jpg', 'published', current_date - interval '1 day',
    'How to Apply for Patta Chitta Online in Tamil Nadu',
    'A practical guide to checking Tamil Nadu land records online.',
    false, true, 126
  ),
  (
    'post-construction-cost-chennai-2026',
    'construction-cost-chennai-per-square-feet-2026',
    'Construction Cost in Chennai Per Square Feet: 2026 Breakdown',
    'Understand the decisions that shape a construction estimate before comparing quotes.',
    $body$## Why there is no single rate
Construction cost depends on the site, structural design, material specifications, services and the level of finish. A per-square-foot figure can help with early budgeting, but it is not a substitute for a project-specific estimate.

## What to include in a first budget
- Site preparation, structure and masonry
- Electrical, plumbing and other building services
- Doors, windows, flooring and finishes
- Design, approvals, site coordination and a contingency

Ask each contractor to state what is included and excluded. Comparing the same scope makes estimates more useful and helps surface decisions that need attention early.$body$,
    'cat-industry-trends', '/media/site.jpg', 'published', current_date - interval '2 days',
    'Construction Cost in Chennai Per Square Feet: 2026',
    'A Chennai construction budgeting guide covering scope, finishes and estimates.',
    true, true, 214
  ),
  (
    'post-plinth-carpet-area',
    'plinth-area-vs-carpet-area-building-construction',
    'Understanding Plinth Area vs. Carpet Area in Building Construction',
    'Learn what each measurement describes and why the distinction matters when planning a home.',
    $body$## Carpet area
Carpet area describes the usable floor area within the internal walls of a home. It is the space available for everyday use and is defined by the applicable regulations and project documents.

## Plinth area
Plinth area is measured at the floor level using the building's external dimensions. It generally includes the thickness of walls and therefore is larger than the carpet area.

When reviewing a plan or quotation, confirm which measurement is being used and ask for the area statement. Consistent definitions make it easier to compare layouts, budgets and proposals.$body$,
    'cat-home-buying', '/media/facade.jpg', 'published', current_date - interval '3 days',
    'Plinth Area vs. Carpet Area in Building Construction',
    'A straightforward guide to two common building area measurements.',
    true, false, 83
  ),
  (
    'post-west-facing-vastu',
    'west-facing-house-vastu-guide-plans-benefits-tips',
    'West-Facing House Vastu Guide: Plans, Benefits & Tips',
    'A balanced look at west-facing home planning, practical comfort and Vastu preferences.',
    $body$## Begin with the site and the brief
A west-facing plot can support many comfortable home layouts. Start with the site dimensions, local planning rules, neighbouring buildings, daylight and the way the family uses each room.

## Bring preferences into the plan
Vastu preferences vary between households. Share them with the design team early so they can be considered alongside ventilation, privacy, circulation and structural requirements.

- Review the entry and room arrangement on the actual site plan.
- Consider afternoon sun, shading and window placement.
- Confirm setbacks and approvals before finalising the layout.

The best plan is one that respects the family's priorities while remaining safe, buildable and suited to the site.$body$,
    'cat-construction-vastu', '/media/residential.jpg', 'published', current_date - interval '4 days',
    'West-Facing House Vastu Guide',
    'Planning considerations for a west-facing home, from layout to comfort.',
    true, true, 177
  ),
  (
    'post-upvc-vs-pvc',
    'difference-between-upvc-and-pvc-modern-homes',
    'Difference Between uPVC and PVC for Modern Homes',
    'A practical comparison of two materials often discussed for windows, doors and services.',
    $body$## How the materials differ
PVC is a broad family of plastic materials used in many building products. uPVC is an unplasticised form commonly used for rigid window and door frames.

## Compare the product, not just the label
Check the intended use, frame profile, hardware, weather sealing, installation method and warranty. A well-specified product installed correctly is more important than a material name alone.

Ask for product specifications and a sample when comparing options. For plumbing or other regulated uses, confirm the product is certified for that application.$body$,
    'cat-home-decor', '/media/interior.jpg', 'published', current_date - interval '5 days',
    'Difference Between uPVC and PVC for Modern Homes',
    'Compare uPVC and PVC products by application, specification and installation.',
    false, false, 55
  ),
  (
    'post-national-building-code',
    'national-building-code-meaning-purpose-importance',
    'National Building Code: Meaning, Purpose & Importance',
    'An introduction to how building codes guide safety, accessibility and coordinated design.',
    $body$## What the National Building Code does
The National Building Code of India provides a model framework for building design, construction and safety. It brings together guidance for structural safety, fire and life safety, services, accessibility and building use.

## Why it matters on a project
Designers, engineers and approving authorities use applicable codes and local rules to coordinate a building that is safe and fit for its intended purpose.

Requirements can vary with building type, location and amendments. Confirm the current applicable provisions with the relevant local authority and qualified project professionals.$body$,
    'cat-industry-trends', '/media/commercial.jpg', 'published', current_date - interval '6 days',
    'National Building Code: Meaning, Purpose & Importance',
    'An introduction to the role of building codes in design and construction.',
    false, false, 39
  ),
  (
    'post-nri-home-building',
    'nri-guide-planning-a-home-in-chennai-from-abroad',
    'Planning a Home in Chennai from Abroad: An NRI Guide',
    'A practical checklist for keeping design decisions, documents and site updates moving across time zones.',
    $body$## Begin with a clear brief
Write down how the home will be used, who will live there and what matters most. Share the site documents, budget range and preferred communication schedule with the project team.

## Set up a reliable review rhythm
Agree how drawings, material selections, site photographs and change requests will be shared. Keep decisions and approvals in one written record so the team can work from the latest information.

- Confirm who can make decisions locally.
- Ask for milestone updates and documented approvals.
- Plan for an in-person or video review at key stages.

Local professionals should confirm current approvals, documentation and statutory requirements for the specific property.$body$,
    'cat-nri-corner', '/media/hero-work.jpg', 'published', current_date,
    'Planning a Home in Chennai from Abroad: An NRI Guide',
    'A checklist for coordinating a Chennai home project from overseas.',
    true, true, 92
  ),
  (
    'post-chennai-site-planning',
    'planning-a-building-site-in-chennai',
    'Planning a Building Site in Chennai: Questions to Ask First',
    'A site-first checklist covering access, documents, services and the people to consult.',
    $body$## Understand the site before designing
Record the plot dimensions, access points and visible constraints. Gather available title and survey documents, and confirm the applicable planning requirements with qualified local professionals.

## Check practical constraints
- Ask how water, power and drainage will connect to the site.
- Review access for construction vehicles and material delivery.
- Discuss sun, shade, ventilation and neighbouring buildings.
- Confirm setbacks, approvals and local conditions before finalising a plan.

A careful early review helps the design respond to the actual plot instead of assumptions.$body$,
    'cat-chennai-spotlight', '/media/site.jpg', 'published', current_date - interval '8 days',
    'Planning a Building Site in Chennai: Questions to Ask First',
    'A practical first checklist for planning a building site in Chennai.',
    false, false, 31
  ),
  (
    'post-small-home-lighting',
    'natural-lighting-ideas-for-compact-homes',
    'Natural Lighting Ideas for Compact Homes',
    'Thoughtful openings, lighter finishes and layered lighting can make a compact home feel welcoming.',
    $body$## Make daylight part of the layout
Consider the sun path, privacy and cross-ventilation while placing windows and internal openings. A well-positioned opening can support both daylight and air movement.

## Keep the palette working with the light
Lighter wall finishes and reflective surfaces can help distribute daylight, while shaded areas and task lighting keep the home comfortable through the day.

- Use layered lighting for reading, cooking and circulation.
- Choose window treatments that balance privacy and daylight.
- Coordinate lighting points with furniture and daily routines.

Each suggestion should be adapted to the specific orientation, climate and needs of the household.$body$,
    'cat-home-decor', '/media/interior.jpg', 'published', current_date - interval '9 days',
    'Natural Lighting Ideas for Compact Homes',
    'Practical daylight and lighting ideas for smaller homes.',
    false, false, 24
  )
on conflict (id) do nothing;
