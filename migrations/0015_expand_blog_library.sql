update blog_posts
set content = regexp_replace(
      content,
      E'\n\n## ',
      E'\n\n![A detail that helps bring the home-planning ideas to life](https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format)\n\n## '
    ) || case category_id
      when 'cat-home-buying' then E'\n\n## A useful next step\nKeep the property records, plans and written answers together as you compare options. A clear paper trail makes it easier to spot details that need a professional review before you commit.\n\nUse the checklist in this guide as a starting point for questions about the specific home, not as a substitute for current documents or qualified advice.'
      when 'cat-construction-vastu' then E'\n\n## Bring the idea back to the site\nEvery plot and household has its own priorities. Mark the choices that matter on the actual plan, then review daylight, ventilation, privacy, structure and local requirements with the design team.\n\nA small comparison of two or three options can make trade-offs easier to see before drawings and materials are finalised.'
      when 'cat-home-decor' then E'\n\n## Test choices in the room\nLook at material samples in the light where they will be used. Consider cleaning, repair, touch and how the finish works beside the other surfaces in the room.\n\nConfirm dimensions, product specifications and installation details before ordering. A coordinated selection usually feels more considered than a collection of attractive samples chosen separately.'
      when 'cat-industry-trends' then E'\n\n## Turn the overview into a decision\nUse the ideas here to prepare a short list of questions for your architect, engineer or contractor. Ask which assumptions affect the answer and what should be confirmed for your project.\n\nRates, products and requirements can change. Keep the date and source of any estimate or recommendation so the team can review current information.'
      when 'cat-chennai-spotlight' then E'\n\n## Check the Chennai site conditions\nA good plan responds to the actual plot: access, neighbouring buildings, levels, drainage and available services. Ask the local project team which current authority requirements apply before fixing the design.\n\nPhotographs and measurements are useful discussion aids, but a site visit and qualified review are needed before decisions are made.'
      when 'cat-nri-corner' then E'\n\n## Keep remote decisions traceable\nAgree who can approve choices locally, how often progress will be shared and where the latest drawings and decisions will live. Ask for updates that explain what changed, what comes next and which response is needed.\n\nA consistent written record helps family members and project professionals stay aligned across time zones.'
      else E'\n\n## Make the next decision clear\nWrite down what you still need to confirm, who can answer it and which documents should support the decision. A short, dated checklist helps turn a broad idea into a practical next step.'
    end,
    updated_at = now()
where status = 'published';

insert into blog_posts (
  id, slug, title, excerpt, content, category_id, featured_image, status,
  published_at, seo_title, seo_description, is_featured, is_most_read, views
) values
  (
    'post-home-orientation-daylight',
    'home-orientation-daylight-and-shade-chennai',
    'Home Orientation in Chennai: Daylight, Shade and Comfort',
    'Plan windows, shade and room placement around the sun, privacy and the way your family lives.',
    $body$## Begin with the plot, not a standard plan
Orientation is one part of a larger design conversation. Before choosing a layout, note the road, neighbouring buildings, plot dimensions and the rooms that need the most privacy or daylight. A plan that works on one site may feel very different on another.

![A contemporary home designed around daylight and shade](https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format)

## Plan for changing light
The sun moves across the day, and nearby walls or trees can change the light that reaches a room. Ask the architect to review the plan at different times of day and explain where direct sun, softer reflected light and shade are expected.

External shading, verandahs and carefully placed openings can help manage glare and heat while keeping rooms bright. Their size and position should respond to the actual site and the household's privacy needs.

## Coordinate comfort with ventilation
Window placement should be considered with cross-ventilation, insect screens, noise and security. A beautiful opening is only useful if it suits how the room will be used and can be operated and maintained comfortably.

- Mark the rooms where morning or evening light matters most.
- Review neighbouring windows and future privacy.
- Coordinate window sizes with the structural and electrical drawings.

## Make a simple design brief
Collect a few site photographs and list the family's daily routines before the first layout review. Ask the design team to show how each option balances daylight, shade, airflow and privacy rather than choosing by orientation alone.$body$,
    'cat-construction-vastu', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=82',
    'published', current_date - interval '21 days', 'Home Orientation, Daylight and Shade in Chennai',
    'A site-first guide to daylight, shading and comfort in a Chennai home.', false, false, 0
  ),
  (
    'post-home-handover-checklist',
    'new-home-handover-checklist-before-moving-in',
    'New Home Handover Checklist: What to Review Before Moving In',
    'A calm, room-by-room walkthrough can help you record questions before taking possession.',
    $body$## Take the walkthrough one room at a time
Bring the approved plan, specification and a written list of agreed items. Check each room in good light, open doors and windows, and note anything that differs from the documents or needs attention.

![A bright finished home ready for a careful walkthrough](https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format)

## Review the visible finishes
Look for consistent tile joints, complete paint coverage and doors that open and close smoothly. Test taps, switches and other fixtures where access is available. Photograph observations and label them by room so they are easy to discuss later.

## Ask for the handover information
Request the relevant keys, appliance instructions, warranties, approved drawings and service details that apply to the property. Ask how to reach the responsible contact if a question arises after move-in.

- Compare the delivered items with the agreed specification.
- Keep a dated list of open items and agreed follow-up.
- Avoid signing a completion record you do not understand.

The exact handover process depends on the agreement and property. Review the documents with an appropriate professional if a significant difference or unresolved issue appears.$body$,
    'cat-home-buying', 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=82',
    'published', current_date - interval '22 days', 'New Home Handover Checklist Before Moving In',
    'Review finishes, services and documents during a new-home handover.', false, false, 0
  ),
  (
    'post-questions-for-architect',
    'questions-to-ask-architect-before-building-a-home',
    'Questions to Ask an Architect Before Building a Home',
    'Use the first design meeting to clarify process, scope, approvals and how decisions will be recorded.',
    $body$## Explain how you want to live
Share who will use the home, what a typical day looks like and which spaces need to change over time. Mention accessibility, storage, work-from-home needs and household routines before the first plan is drawn.

![Architectural details being reviewed for a new home](https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format)

## Clarify the design process
Ask what information the architect needs from you, how many options are included and when the main decisions are made. Understand who coordinates engineering, services and approvals, and how revisions affect the schedule and fee.

## Talk about budget and buildability
Share a realistic budget range and ask how design choices will be checked against it. Clarify what is included in professional services and construction estimates, and when a quantity or specification review is appropriate.

- Who is the day-to-day contact for questions?
- How will drawings and approved changes be shared?
- What should be confirmed before a contractor is appointed?

## Leave with clear next steps
After the meeting, record documents to gather, site measurements to confirm and decisions that can wait. A useful brief gives the project team a shared reference rather than relying on memory.$body$,
    'cat-chennai-spotlight', 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=82',
    'published', current_date - interval '23 days', 'Questions to Ask an Architect Before Building',
    'Prepare for a first architecture meeting with questions about process and scope.', false, false, 0
  ),
  (
    'post-tile-selection-chennai',
    'choosing-floor-tiles-for-chennai-home',
    'Choosing Floor Tiles for a Chennai Home: A Practical Guide',
    'Compare finish, slip resistance, maintenance and replacement availability before choosing a tile.',
    $body$## Start with how each room is used
Entryways, kitchens, bathrooms and bedrooms have different demands. Think about water, foot traffic, cleaning habits and whether anyone in the household needs a more forgiving or slip-resistant surface.

![Natural stone and tile finishes for a considered interior](https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format)

## Compare samples in place
View samples near the actual wall colour and natural light. A glossy surface may reflect more light but also show marks; a textured finish can change how it feels underfoot and how easily it is cleaned.

Ask the supplier for the product dimensions, intended application and care instructions. Keep a spare tile from the same batch where practical, because replacement shades can vary later.

## Check the installation details
Confirm the substrate, levelling, grout colour and joint width with the installer. Discuss thresholds and how the tile meets doors, balconies and adjacent flooring before work starts.

- Order a small extra quantity for cuts and future repairs.
- Check batch numbers before installation.
- Keep product and cleaning instructions with the home records.

The right choice balances appearance with everyday use. Ask a qualified installer to confirm suitability for wet areas and the specific floor condition.$body$,
    'cat-home-decor', 'https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1400&q=82',
    'published', current_date - interval '24 days', 'Choosing Floor Tiles for a Chennai Home',
    'Choose home flooring by room use, finish, maintenance and installation details.', false, false, 0
  ),
  (
    'post-rainwater-harvesting-home',
    'rainwater-harvesting-home-design-basics',
    'Rainwater Harvesting at Home: Design Details to Discuss Early',
    'Plan roof runoff, filters, storage and maintenance access as part of the building design.',
    $body$## Map where the rain goes
Start by identifying roof areas, downpipes, paved surfaces and the parts of the plot where water can safely move. A simple drainage sketch helps the design team coordinate the roof, site levels and collection points.

![A home landscape that makes room for rain and planting](https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format)

## Coordinate collection and overflow
Discuss screens or filters, the route to a storage or recharge feature and what happens during heavy rain. Overflow should have a safe path that does not send water toward foundations, neighbouring plots or entrances.

## Design for routine maintenance
Leaves and dust collect at gutters, filters and inlets. Make these parts reachable for inspection and cleaning, and ask who will maintain them after the home is occupied.

- Keep access points visible and easy to reach.
- Coordinate recharge and storage with plumbing drawings.
- Check local requirements with the relevant professional.

## Review the whole site
Rainwater design works best with the ground levels, planting, paving and drainage considered together. Ask the architect or plumbing consultant to explain how the system behaves in both ordinary showers and intense rainfall.$body$,
    'cat-chennai-spotlight', 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=82',
    'published', current_date - interval '25 days', 'Rainwater Harvesting at Home: Design Basics',
    'Discuss roof runoff, storage, overflow and maintenance in a home design.', false, false, 0
  ),
  (
    'post-building-approval-steps',
    'building-approval-process-homeowners-tamil-nadu',
    'Building Approval Process: A Homeowner’s Preparation Guide',
    'Get the site documents and design information organised before starting an approval submission.',
    $body$## Confirm the authority and application type
Requirements depend on location, building type and the proposal. Ask a qualified local architect or engineer which authority handles the site and what current process applies before preparing drawings.

![A residential building viewed from its street frontage](https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format)

## Assemble consistent project documents
The application may depend on property records, survey information, site plans and drawings. Check that names, dimensions and survey identifiers match across the documents, and resolve differences before submission.

## Review the plans as a homeowner
Ask the professional to walk you through access, setbacks, parking, floor areas, services and the features that need authority review. Understanding the submitted design can help you notice errors before they become expensive changes.

- Keep a dated copy of what is submitted.
- Record any clarification requested by the authority.
- Do not assume approval from an older drawing or neighbouring property.

## Allow time for questions
Submissions can require clarification or revision. Keep a record of responses and use the latest approved drawings as the reference for later work.

This overview is not legal or approval advice. Confirm current requirements for the exact site with the responsible authority and a qualified professional.$body$,
    'cat-home-buying', 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=82',
    'published', current_date - interval '26 days', 'Building Approval Preparation Guide for Homeowners',
    'Prepare site records and plans for a building-approval discussion.', false, false, 0
  ),
  (
    'post-window-specification-guide',
    'choosing-home-windows-light-ventilation-maintenance',
    'Choosing Home Windows: Light, Ventilation and Maintenance',
    'Look beyond the frame material to the opening, hardware, weather seals and installation quality.',
    $body$## Match the opening to the room
A bedroom, kitchen and stair landing have different needs for privacy, ventilation and daylight. Consider how the window opens, where furniture sits and whether the opening can be cleaned safely.

![Window openings bring daylight into a calm living space](https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format)

## Compare the complete specification
Ask about the frame profile, glass, hardware, mesh, seals and intended exposure. A product name alone does not explain sound reduction, weather performance or the effort needed for maintenance.

## Coordinate with the building envelope
The frame installation and waterproofing detail matter as much as the sample. Review sill levels, drainage, shade and the junction with the wall before plaster and finishes are complete.

- Ask for written product and warranty information.
- Confirm replacement parts are available locally.
- Include safe cleaning access in the design.

## Choose for long-term use
Compare samples and operation in person where possible. Have the project professional confirm that the selected system suits the site conditions, the wall construction and the way the room will be used.$body$,
    'cat-construction-vastu', 'https://images.unsplash.com/photo-1600607687960-8d98c60ee167?auto=format&fit=crop&w=1400&q=82',
    'published', current_date - interval '27 days', 'Choosing Home Windows for Light and Ventilation',
    'Compare window design, specification, installation and maintenance needs.', false, false, 0
  ),
  (
    'post-multigenerational-home-layout',
    'multigenerational-home-layout-privacy-accessibility',
    'Designing a Multigenerational Home: Privacy, Access and Shared Space',
    'Plan for different routines with comfortable circulation, flexible rooms and thoughtful privacy.',
    $body$## Learn how the household moves
List the daily routines of everyone who will use the home. Think about quiet hours, cooking, visitors, work, care needs and where family members naturally gather.

![A welcoming shared living room with space for the whole family](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format)

## Balance shared and private areas
Shared dining or living spaces can bring the household together, while a quiet room or flexible nook gives people a place to work or rest. Consider sightlines and sound between bedrooms and active areas.

## Make circulation comfortable
Review door widths, steps, lighting, handholds and bathroom access with the household and design team. Future needs are easier to consider while the plan is still flexible than after construction is complete.

- Keep frequently used rooms easy to reach.
- Add storage where daily items are used.
- Plan a flexible room that can change purpose.

## Plan for change
Ask which walls or spaces could adapt if household needs evolve. A home that supports privacy and connection can feel generous even when its footprint is modest.$body$,
    'cat-home-decor', 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1400&q=82',
    'published', current_date - interval '28 days', 'Multigenerational Home Layout and Accessibility',
    'Plan a home around family routines, comfortable access and flexible spaces.', false, false, 0
  ),
  (
    'post-home-construction-timeline',
    'home-construction-timeline-phases-and-decisions',
    'Home Construction Timeline: Phases, Decisions and What Can Affect Them',
    'Understand the broad sequence of a build and why site, approvals and selections influence timing.',
    $body$## Start with the work sequence
Home projects commonly move through planning and approvals, site preparation, structure, services, finishes and handover. The exact sequence depends on the design, contractor, site conditions and the approvals required.

![A construction site showing the structure taking shape](https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format)

## Identify decisions with long lead times
Windows, doors, tiles, sanitaryware and other specified items may need to be finalised before installation. Ask the project team when each selection is due and what happens if a decision changes late.

## Track progress against agreed milestones
Use a written programme that names the work, expected dates and dependencies. A milestone should describe something observable, not just a percentage that is difficult to interpret.

- Keep approvals and drawing revisions dated.
- Record weather or site issues that change the sequence.
- Link payment stages to the agreed scope and progress.

## Leave room for proper checks
Inspections, testing and curing are part of good work and should not be rushed to meet a headline date. Ask the contractor how quality checks will be recorded before finishes conceal work.

Only the project team can prepare a realistic timeline after reviewing the site, drawings and current approvals.$body$,
    'cat-industry-trends', 'https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?auto=format&fit=crop&w=1400&q=82',
    'published', current_date - interval '29 days', 'Home Construction Timeline and Project Phases',
    'Learn the broad stages of a build and what can affect the schedule.', false, false, 0
  ),
  (
    'post-plot-due-diligence-chennai',
    'plot-purchase-due-diligence-checklist-chennai',
    'Buying a Plot in Chennai: A Practical Due-Diligence Checklist',
    'Review boundaries, access, records, approvals and site conditions with qualified local advisers.',
    $body$## Verify the property details
Compare the survey number, boundaries, extent and owner details across the documents provided. A legal professional can advise which records and searches are appropriate for the specific transaction.

![A residential plot considered in its wider neighbourhood context](https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format)

## Visit the site and its surroundings
Observe road access, nearby construction, levels, drainage and available utilities. Ask how the site connects to public roads and whether the physical boundaries match the survey information.

## Check planning context
Confirm the land use, authority, approval pathway and any restrictions that may affect the proposed home. Do not rely only on a seller statement, an old plan or what has been built nearby.

- Have the documents reviewed independently.
- Ask for a recent survey where needed.
- Record open questions and written answers before payment.

## Make the decision with the right advice
Plot due diligence combines legal, planning and physical checks. Engage qualified local professionals to review the actual parcel before making a financial commitment.$body$,
    'cat-home-buying', 'https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1400&q=82',
    'published', current_date - interval '30 days', 'Plot Purchase Due Diligence Checklist for Chennai',
    'Review plot records, boundaries and planning context before buying land.', false, false, 0
  ),
  (
    'post-passive-cooling-home',
    'passive-cooling-design-ideas-for-indian-homes',
    'Passive Cooling Ideas for Indian Homes: Shade, Airflow and Materials',
    'Reduce heat gain through site-aware planning before relying only on mechanical cooling.',
    $body$## Begin with sun and shade
Study which walls and windows receive strong sun and when. Shading devices, balconies, trees and the placement of rooms can help manage heat, but each choice should suit the orientation and the site.

![A shaded home exterior with planting and filtered daylight](https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format)

## Support air movement
Cross-ventilation depends on openings, internal routes, wind conditions and privacy. Ask the designer to show how air is expected to move through occupied rooms, and how screens, security and noise affect the openings.

## Choose materials as a system
Roof build-up, wall exposure, glazing and surface colour influence comfort together. Compare specific assemblies and product data rather than assuming one material or paint will solve overheating.

- Add shade where the sun reaches the facade.
- Keep windows usable and maintainable.
- Coordinate fans, lighting and cooling equipment early.

## Review comfort with the household
The right balance depends on the climate, site and people who live there. Discuss expected room use and maintenance with the architect and building-services professional before finalising the design.$body$,
    'cat-industry-trends', 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=82',
    'published', current_date - interval '31 days', 'Passive Cooling Ideas for Indian Homes',
    'Plan shade, ventilation and material choices for a more comfortable home.', false, false, 0
  ),
  (
    'post-apartment-or-independent-home',
    'apartment-vs-independent-house-chennai',
    'Apartment or Independent House in Chennai: How to Compare',
    'Compare daily routines, maintenance, ownership responsibilities and location before choosing.',
    $body$## Compare the way you want to live
Think about commute, access to services, privacy, outdoor space and how much time you want to spend managing a property. A larger area is not automatically a better fit if the location or upkeep does not suit the household.

![A modern residential building in an established neighbourhood](https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format)

## Understand costs beyond the purchase
For an apartment, review recurring maintenance, shared facilities and the association arrangements. For an independent home, consider repairs, security, utilities and responsibility for external areas.

## Review documents and future plans
Check the relevant title, approvals, project information and agreement with qualified advisers. Ask about planned infrastructure and construction nearby, and consider how each option may work if your household needs change.

- Compare the same locations and realistic budgets.
- Ask what is included in the monthly and annual costs.
- Inspect the property at different times of day.

## Choose for the next chapter
Create a simple scorecard for the factors that matter most: accessibility, privacy, maintenance, flexibility and total cost. The decision should reflect your own priorities rather than a universal rule.$body$,
    'cat-home-buying', 'https://images.unsplash.com/photo-1600566753051-f0b89df2dd90?auto=format&fit=crop&w=1400&q=82',
    'published', current_date - interval '32 days', 'Apartment vs Independent House in Chennai',
    'Compare lifestyle, upkeep, documents and costs when choosing a home.', false, false, 0
  )
on conflict (id) do nothing;
