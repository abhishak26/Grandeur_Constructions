-- Rename visible editorial copy while preserving stored identifiers and slugs.
do $office$
declare
  target record;
begin
  for target in
    select * from (values
      ('website_settings', 'company_name'),
      ('website_settings', 'tagline'),
      ('website_settings', 'address'),
      ('website_settings', 'seo_title'),
      ('website_settings', 'seo_description'),
      ('homepage_content', 'hero_heading'),
      ('homepage_content', 'hero_highlight'),
      ('homepage_content', 'hero_description'),
      ('homepage_content', 'primary_cta_text'),
      ('homepage_content', 'secondary_cta_text'),
      ('homepage_content', 'about_heading'),
      ('homepage_content', 'about_body'),
      ('homepage_content', 'mission'),
      ('homepage_content', 'vision'),
      ('homepage_content', 'founder_name'),
      ('homepage_content', 'founder_bio'),
      ('homepage_content', 'consultation_heading'),
      ('homepage_content', 'consultation_body'),
      ('services', 'title'),
      ('services', 'summary'),
      ('services', 'description'),
      ('services', 'image_alt'),
      ('projects', 'name'),
      ('projects', 'location'),
      ('projects', 'category'),
      ('projects', 'description'),
      ('project_images', 'alt'),
      ('testimonials', 'quote'),
      ('testimonials', 'author_name'),
      ('testimonials', 'author_role'),
      ('testimonials', 'location'),
      ('team_members', 'name'),
      ('team_members', 'designation'),
      ('team_members', 'bio'),
      ('blog_categories', 'name'),
      ('blog_posts', 'title'),
      ('blog_posts', 'excerpt'),
      ('blog_posts', 'content'),
      ('blog_posts', 'seo_title'),
      ('blog_posts', 'seo_description'),
      ('hero_slides', 'alt'),
      ('faqs', 'question'),
      ('faqs', 'answer'),
      ('principles', 'title'),
      ('principles', 'body'),
      ('process_steps', 'title'),
      ('process_steps', 'body'),
      ('media_assets', 'alt')
    ) as text_columns(table_name, column_name)
  loop
    execute format(
      'update %I set %I = replace(replace(replace(%I, %L, %L), %L, %L), %L, %L) where %I ilike %L',
      target.table_name,
      target.column_name,
      target.column_name,
      'STUDIO',
      'OFFICE',
      'Studio',
      'Office',
      'studio',
      'office',
      target.column_name,
      '%studio%'
    );
  end loop;
end
$office$;
