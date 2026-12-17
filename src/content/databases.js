// Bases de datos pequeñas para practicar SQL.
export const databases = {
  tienda: `
CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT, categoria TEXT, precio REAL, stock INTEGER);
INSERT INTO productos VALUES (1,'Cuaderno','papelería',2.5,120),(2,'Lápiz','papelería',0.5,300),(3,'Mochila','accesorios',25,15),(4,'Audífonos','tecnología',18,40),(5,'Teclado','tecnología',32,0),(6,'Botella','accesorios',9,60);
CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT, ciudad TEXT);
INSERT INTO clientes VALUES (1,'Ana','Quito'),(2,'Luis','Guayaquil'),(3,'Marta','Quito'),(4,'Pedro','Cuenca');
CREATE TABLE ventas (id INTEGER PRIMARY KEY, cliente_id INTEGER, producto_id INTEGER, cantidad INTEGER);
INSERT INTO ventas VALUES (1,1,1,4),(2,1,4,1),(3,2,3,1),(4,3,2,10),(5,3,1,2),(6,2,6,3);`
};
