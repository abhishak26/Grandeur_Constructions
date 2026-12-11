delete from projects where status = 'ongoing';

alter table projects drop constraint if exists projects_status_chk;
alter table projects
  add constraint projects_status_chk check (status in ('completed', 'design'));
