insert into categories (name, description)
values
  ('Tecnologicos', 'Hardware, software, soporte tecnico y equipamiento informatico.'),
  ('Insumos de oficina', 'Mobiliario, papeleria, consumibles y equipamiento administrativo.'),
  ('Construccion', 'Obras, mantenimiento edilicio, materiales y servicios constructivos.'),
  ('Limpieza', 'Servicios e insumos de limpieza institucional.'),
  ('Alimentos', 'Proveedores de alimentos y servicios relacionados.'),
  ('Servicios profesionales', 'Consultoria, auditoria, capacitacion y servicios especializados.'),
  ('Transporte', 'Logistica, traslados y mantenimiento de flota.'),
  ('Mantenimiento', 'Reparaciones, servicios tecnicos y mantenimiento preventivo.')
on conflict (name) do update
set description = excluded.description;

insert into suppliers (
  slug,
  business_name,
  tax_id,
  contact_name,
  email,
  phone,
  city,
  province,
  status,
  category_id,
  score,
  rating
)
values
  (
    'tecnosoluciones-sa',
    'TecnoSoluciones S.A.',
    '30-71458210-8',
    'Laura Gomez',
    'compras@tecnosoluciones.example',
    '381 455-1200',
    'CABA',
    'Buenos Aires',
    'active',
    (select id from categories where name = 'Tecnologicos'),
    92,
    4.9
  ),
  (
    'compumax-srl',
    'CompuMax SRL',
    '30-68542113-2',
    'Martin Ruiz',
    'ventas@compumax.example',
    '381 455-2200',
    'CABA',
    'Buenos Aires',
    'active',
    (select id from categories where name = 'Tecnologicos'),
    87,
    4.6
  ),
  (
    'digital-office-sa',
    'Digital Office SA',
    '30-70214851-1',
    'Paula Medina',
    'documentacion@digitaloffice.example',
    '381 455-3300',
    'GBA',
    'Buenos Aires',
    'observed',
    (select id from categories where name = 'Tecnologicos'),
    82,
    4.4
  ),
  (
    'insumos-del-centro',
    'Insumos del Centro',
    '30-69021477-4',
    'Sofia Cano',
    'administracion@insumoscentro.example',
    '381 455-4400',
    'Tucuman',
    'Tucuman',
    'active',
    (select id from categories where name = 'Insumos de oficina'),
    88,
    4.7
  ),
  (
    'construcciones-del-sur',
    'Construcciones del Sur',
    '30-71190472-9',
    'Daniel Luna',
    'licitaciones@construcciones-sur.example',
    '381 455-5500',
    'Tucuman',
    'Tucuman',
    'active',
    (select id from categories where name = 'Construccion'),
    90,
    4.8
  )
on conflict (slug) do update
set
  business_name = excluded.business_name,
  tax_id = excluded.tax_id,
  contact_name = excluded.contact_name,
  email = excluded.email,
  phone = excluded.phone,
  city = excluded.city,
  province = excluded.province,
  status = excluded.status,
  category_id = excluded.category_id,
  score = excluded.score,
  rating = excluded.rating,
  updated_at = now();

insert into purchase_requests (
  slug,
  title,
  description,
  category_name,
  budget,
  priority,
  status,
  due_date,
  criteria,
  required_documents
)
values
  (
    'servicio-limpieza-edificios',
    'Servicio de limpieza edificios',
    'Contratacion de servicio integral de limpieza para dependencias municipales con cobertura semanal y reposicion de insumos basicos.',
    'Limpieza',
    9800000,
    'high',
    'triage',
    '2026-06-20',
    '["Documentacion vigente", "Cobertura en edificios publicos", "Antecedentes sin alertas graves", "Capacidad operativa comprobable"]'::jsonb,
    '["Constancia fiscal", "Seguro / ART", "Nomina de personal", "Habilitacion municipal"]'::jsonb
  ),
  (
    'compra-sillas-ergonomicas',
    'Compra de sillas ergonomicas',
    'Adquisicion de sillas ergonomicas para oficinas administrativas, con garantia minima de 12 meses y entrega parcial por area.',
    'Insumos de oficina',
    4200000,
    'medium',
    'draft',
    '2026-06-24',
    '["Precio competitivo", "Entrega dentro de 15 dias", "Garantia documentada", "Experiencia con organismos publicos"]'::jsonb,
    '["Constancia fiscal", "Catalogo tecnico", "Garantia", "Declaracion jurada"]'::jsonb
  ),
  (
    'renovacion-notebooks',
    'Renovacion de notebooks',
    'Compra de notebooks para renovar equipos de areas tecnicas, con soporte postventa y documentacion de garantia.',
    'Tecnologicos',
    18400000,
    'high',
    'recommended',
    '2026-06-28',
    '["Score mayor a 80", "Documentacion completa", "Entrega a tiempo", "Soporte tecnico local"]'::jsonb,
    '["Constancia fiscal", "Garantia fabricante", "Ficha tecnica", "Declaracion jurada"]'::jsonb
  )
on conflict (slug) do update
set
  title = excluded.title,
  description = excluded.description,
  category_name = excluded.category_name,
  budget = excluded.budget,
  priority = excluded.priority,
  status = excluded.status,
  due_date = excluded.due_date,
  criteria = excluded.criteria,
  required_documents = excluded.required_documents,
  updated_at = now();

insert into supplier_recommendations (
  request_id,
  supplier_id,
  rank,
  score,
  price_estimate,
  rationale,
  criteria
)
select
  request.id,
  supplier.id,
  recommendation.rank,
  recommendation.score,
  recommendation.price_estimate,
  recommendation.rationale,
  recommendation.criteria
from (
  values
    ('renovacion-notebooks', 'tecnosoluciones-sa', 1, 92, 18100000, 'Mayor score, documentacion completa y soporte tecnico comprobado.', '{"fit":"Excelente"}'::jsonb),
    ('renovacion-notebooks', 'compumax-srl', 2, 87, 17800000, 'Precio competitivo y buen historial, con menor volumen reciente.', '{"fit":"Muy bueno"}'::jsonb),
    ('renovacion-notebooks', 'digital-office-sa', 3, 82, 18000000, 'Cumple requisitos tecnicos, pero tiene documentacion por vencer.', '{"fit":"Bueno"}'::jsonb),
    ('servicio-limpieza-edificios', 'construcciones-del-sur', 1, 90, 9500000, 'Buen cumplimiento operativo y antecedentes validados.', '{"fit":"Muy confiable"}'::jsonb),
    ('servicio-limpieza-edificios', 'insumos-del-centro', 2, 88, 9200000, 'Documentacion completa y respuesta rapida a cambios.', '{"fit":"Confiable"}'::jsonb),
    ('servicio-limpieza-edificios', 'digital-office-sa', 3, 82, 8900000, 'Oferta conveniente, pendiente revisar vencimientos documentales.', '{"fit":"Bueno"}'::jsonb),
    ('compra-sillas-ergonomicas', 'insumos-del-centro', 1, 88, 4000000, 'Mejor encaje por rubro, documentacion completa y experiencia en insumos.', '{"fit":"Confiable"}'::jsonb),
    ('compra-sillas-ergonomicas', 'compumax-srl', 2, 87, 4100000, 'Buen cumplimiento historico y entrega ordenada, aunque menos especifico en mobiliario.', '{"fit":"Muy bueno"}'::jsonb),
    ('compra-sillas-ergonomicas', 'digital-office-sa', 3, 82, 3900000, 'Precio menor, sujeto a regularizar documentacion por vencer.', '{"fit":"Bueno"}'::jsonb)
) as recommendation(request_slug, supplier_slug, rank, score, price_estimate, rationale, criteria)
join purchase_requests request on request.slug = recommendation.request_slug
join suppliers supplier on supplier.slug = recommendation.supplier_slug
on conflict (request_id, supplier_id) do update
set
  rank = excluded.rank,
  score = excluded.score,
  price_estimate = excluded.price_estimate,
  rationale = excluded.rationale,
  criteria = excluded.criteria;

insert into documents (supplier_id, name, status, expires_at, file_url)
select supplier.id, document.name, document.status, document.expires_at::date, null
from (
  values
    ('tecnosoluciones-sa', 'Constancia fiscal', 'valid', '2026-08-29'),
    ('tecnosoluciones-sa', 'Habilitacion comercial', 'valid', '2026-10-14'),
    ('tecnosoluciones-sa', 'Seguro / ART', 'review', '2026-07-04'),
    ('compumax-srl', 'Constancia fiscal', 'valid', '2026-09-01'),
    ('compumax-srl', 'Garantia fabricante', 'valid', '2026-11-10'),
    ('digital-office-sa', 'Constancia fiscal', 'review', '2026-06-28'),
    ('insumos-del-centro', 'Constancia fiscal', 'valid', '2026-09-15'),
    ('construcciones-del-sur', 'Seguro / ART', 'valid', '2026-10-20')
) as document(supplier_slug, name, status, expires_at)
join suppliers supplier on supplier.slug = document.supplier_slug
where not exists (
  select 1
  from documents existing
  where existing.supplier_id = supplier.id
    and existing.name = document.name
);

insert into ratings (
  supplier_id,
  price,
  compliance,
  quality,
  delivery_time,
  service,
  documentation,
  notes
)
select supplier.id, rating.price, rating.compliance, rating.quality, rating.delivery_time, rating.service, rating.documentation, rating.notes
from (
  values
    ('tecnosoluciones-sa', 5, 5, 5, 5, 5, 5, 'Excelente cumplimiento y documentacion completa.'),
    ('compumax-srl', 4, 5, 4, 4, 5, 5, 'Buen proveedor tecnologico con respuesta ordenada.'),
    ('digital-office-sa', 4, 4, 4, 4, 4, 3, 'Buen precio, revisar documentacion proxima a vencer.'),
    ('insumos-del-centro', 5, 4, 4, 5, 4, 5, 'Muy buen encaje para insumos administrativos.'),
    ('construcciones-del-sur', 4, 5, 5, 5, 4, 5, 'Historial operativo confiable.')
) as rating(supplier_slug, price, compliance, quality, delivery_time, service, documentation, notes)
join suppliers supplier on supplier.slug = rating.supplier_slug
where not exists (
  select 1
  from ratings existing
  where existing.supplier_id = supplier.id
    and existing.notes = rating.notes
);

insert into contracts (supplier_id, title, amount, contracted_at)
select supplier.id, contract.title, contract.amount, contract.contracted_at::date
from (
  values
    ('tecnosoluciones-sa', 'Compra de notebooks', 18100000, '2026-05-18'),
    ('compumax-srl', 'Renovacion de perifericos', 6800000, '2026-04-03'),
    ('insumos-del-centro', 'Provision de insumos de oficina', 3200000, '2026-03-28'),
    ('construcciones-del-sur', 'Mantenimiento edilicio preventivo', 9500000, '2026-02-22')
) as contract(supplier_slug, title, amount, contracted_at)
join suppliers supplier on supplier.slug = contract.supplier_slug
where not exists (
  select 1
  from contracts existing
  where existing.supplier_id = supplier.id
    and existing.title = contract.title
);

insert into antecedents (supplier_id, title, description, severity)
select supplier.id, antecedent.title, antecedent.description, antecedent.severity
from (
  values
    ('digital-office-sa', 'Documentacion por vencer', 'Debe actualizar constancia fiscal antes de avanzar con nuevas contrataciones.', 'medium'),
    ('compumax-srl', 'Demora en entrega', 'Demora menor registrada en entrega de perifericos.', 'low'),
    ('construcciones-del-sur', 'Inspeccion aprobada', 'Inspeccion operativa aprobada sin observaciones.', 'info'),
    ('tecnosoluciones-sa', 'Antecedentes validados', 'Proveedor validado sin alertas graves.', 'info')
) as antecedent(supplier_slug, title, description, severity)
join suppliers supplier on supplier.slug = antecedent.supplier_slug
where not exists (
  select 1
  from antecedents existing
  where existing.supplier_id = supplier.id
    and existing.title = antecedent.title
);

select 'categories' as table_name, count(*) as rows from categories
union all select 'suppliers', count(*) from suppliers
union all select 'purchase_requests', count(*) from purchase_requests
union all select 'supplier_recommendations', count(*) from supplier_recommendations
union all select 'documents', count(*) from documents
union all select 'ratings', count(*) from ratings
union all select 'contracts', count(*) from contracts
union all select 'antecedents', count(*) from antecedents
order by table_name;
