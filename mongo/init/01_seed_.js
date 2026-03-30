db = db.getSiblingDB('shop');

db.products.insertMany ([
    {
         name: "laptop", 
         category: "Electronics",
         price: 320000,
         tags: ["computer ", "study" , "work"]
    } ,
    { 
        name: "notebook" ,
        category: "Stationery", 
        price: 720000,
        tags: ["movie" , "study"]} , 
        {
        name: "phone" , 
        category: "Electronics", 
        price: 230000,
        tags: ["mobile", "communication"]
        } ] )  ;