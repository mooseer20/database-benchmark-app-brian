create table if not exists student (

     id int auto_increment primary key , 
     f_name varchar(100) not null,
     email varchar(100) unique not null ,
     course int not null ) ;

      insert into student (f_name, email, course)
      values 
    ('Brian Moser' , 'bineyy00@gmail.com', 4),
    ('Sarmen Apresyan' , 'apresyansarmen@gmail.com', 3),
    ('Daryl Dixon' , 'darylcrossbow2@gmail.com', 6),
    ('Rick Grimes' , 'Wreckwreck55@gmail.com' , 1),
    ('Michonne Hawthorne', 'michonne.hawk33@gmail.com', 2),
    ('Glenn Rhee', 'glenn.rhee77@gmail.com', 5),
    ('Maggie Greene', 'maggie.greene44@gmail.com', 3),
    ('Carol Peletier', 'carol.peletier88@gmail.com', 1),
    ('Negan Smith', 'negan.smith66@gmail.com', 6),
    ('Abraham Ford', 'abraham.ford21@gmail.com', 4),
    ('Eugene Porter', 'eugene.porter55@gmail.com', 2),
    ('Rosita Espinosa', 'rosita.espinosa39@gmail.com', 5),
    ('Sasha Williams', 'sasha.williams12@gmail.com', 3),
    ('Tyreese Williams', 'tyreese.will47@gmail.com', 1),
    ('Beth Greene', 'beth.greene91@gmail.com', 6),
    ('Hershel Greene', 'hershel.greene58@gmail.com', 4),
    ('Shane Walsh', 'shane.walsh83@gmail.com', 2),
    ('Lori Grimes', 'lori.grimes27@gmail.com', 5),
    ('Carl Grimes', 'carl.grimes14@gmail.com', 3),
    ('Judith Grimes', 'judith.grimes60@gmail.com', 1),
    ('Ezekiel Sutton', 'ezekiel.king75@gmail.com', 6),
    ('Morgan Jones', 'morgan.jones32@gmail.com', 4),
    ('Aaron Ross', 'aaron.ross49@gmail.com', 2),
    ('Jesus Rovia', 'jesus.rovia86@gmail.com', 5),
    ('Enid Clark', 'enid.clark53@gmail.com', 3),
    ('Simon Morrow', 'simon.saviors18@gmail.com', 1),
    ('Dwight Cooper', 'dwight.cooper71@gmail.com', 6),
    ('Sherry Cooper', 'sherry.cooper26@gmail.com', 4),
    ('Gabriel Stokes', 'gabriel.stokes94@gmail.com', 2),
    ('Tara Chambler', 'tara.chambler37@gmail.com', 5),
    ('Merle Dixon', 'merle.dixon63@gmail.com', 3),
    ('Dale Horvath', 'dale.horvath08@gmail.com', 1),
    ('Andrea Harrison', 'andrea.harrison45@gmail.com', 6),
    ('Spencer Monroe', 'spencer.monroe29@gmail.com', 4);
    