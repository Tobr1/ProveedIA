-- Apply together with institutional authentication.
-- Public catalog remains available; operational and sensitive data requires a session.

drop policy if exists "public read purchase requests" on purchase_requests;
drop policy if exists "public read recommendations" on supplier_recommendations;
drop policy if exists "public read documents" on documents;
drop policy if exists "public read ratings" on ratings;
drop policy if exists "public read contracts" on contracts;
drop policy if exists "public read antecedents" on antecedents;

drop policy if exists "authenticated read purchase requests" on purchase_requests;
drop policy if exists "authenticated read recommendations" on supplier_recommendations;
drop policy if exists "authenticated read documents" on documents;
drop policy if exists "authenticated read ratings" on ratings;
drop policy if exists "authenticated read contracts" on contracts;
drop policy if exists "authenticated read antecedents" on antecedents;

create policy "authenticated read purchase requests" on purchase_requests for select to authenticated using (true);
create policy "authenticated read recommendations" on supplier_recommendations for select to authenticated using (true);
create policy "authenticated read documents" on documents for select to authenticated using (true);
create policy "authenticated read ratings" on ratings for select to authenticated using (true);
create policy "authenticated read contracts" on contracts for select to authenticated using (true);
create policy "authenticated read antecedents" on antecedents for select to authenticated using (true);

revoke all on table user_profiles from anon;
revoke select on table purchase_requests from anon;
revoke select on table supplier_recommendations from anon;
revoke select on table documents from anon;
revoke select on table ratings from anon;
revoke select on table contracts from anon;
revoke select on table antecedents from anon;

grant select on table categories to anon, authenticated;
grant select on table suppliers to anon, authenticated;
grant select, insert, update, delete on table purchase_requests to authenticated;
grant select, insert, update, delete on table supplier_recommendations to authenticated;
grant select, insert, update, delete on table documents to authenticated;
grant select, insert, update, delete on table ratings to authenticated;
grant select, insert, update, delete on table contracts to authenticated;
grant select, insert, update, delete on table antecedents to authenticated;
