# Library Management API

This is a simple Library Management BookStore API built with Node.js, Express, and Mongoose, allowing users to manage authors and books.

## Features

- **Create Authors:** Add new authors to the library system.
- **Create Books:** Add new books, linking them to existing authors.
- **View All Books:** Retrieve a list of all books, including details of their respective authors.
- **Search Books by Author:** Find books by searching for an author's name (case-insensitive).
- **Update Books:** Modify details of existing books.
- **Delete Books:** Remove books from the library system.

## Technologies Used

- **Node.js:** JavaScript runtime environment.
- **Express.js:** Web application framework for Node.js.
- **Mongoose:** MongoDB object modeling for Node.js.
- **MongoDB:** NoSQL database for data storage.

## Setup and Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ogiralasravani/bookstore-api-upload.git
   cd bookstore-api-upload

- To complete the "Setup and Installation" section, the following steps are required after cloning the repository and navigating into the     BookStore_Management_API directory: Install dependencies.

    npm install

- This command installs all the necessary packages listed in the package.json file, including Express and Mongoose. Configure environment variables.

- Create a .env file in the root directory of the project. This file will contain sensitive information such as your MongoDB connection string.

    MONGODB_URI=your_mongodb_connection_string
    PORT=3000

- Replace your_mongodb_connection_string with your actual MongoDB connection string. You can also adjust the PORT if needed. Start the server.    

    npm run dev

- This command typically runs the main server file server.js and starts the API.  
- The API will be available at http://localhost:3000 (or your configured port).

## API Endpoints and Postman Requests: 
Here we are using postman for post, get, update and delete books requests

## Authors:

1. Create an Author
- Endpoint: POST /api/authors/add (EX: http://localhost:3000/api/authors/add)
- Body: raw (JSON)
       
        {
        "name": "Jane Austen",
        }


## Books:

1. Create a Book

- Endpoint: POST /api/books/add  (EX: http://localhost:3000/api/books/add)
- Body: raw (JSON)

       {
       "title":"first book added",
       "author":"69271c181612e631f0c098e5",// Replace with an actual Author ID
       "year":"2018"
       }

2. View All Books (with Author Details)

- Endpoint: GET /api/books/get  (EX: http://localhost:3000/api/books/get)

3. Search for Books by Author Name

- Endpoint: GET /api/books/get/search-by-author?authorName=kishore  (EX: http://localhost:3000/api/books/get/search-by-author?authorName=kishore)

4. Update a Book

- Endpoint: PUT /api/books/update/:id (Replace :id with the Book ID) (EX: http://localhost:3000/api/books/update/69271c311612e631f0c098e7)
- Body: raw (JSON)
      
    {
    "title":"first book updated",
    "author":"6926cf1d43921008ced06466",
    "year":"2025"
    }

5. Delete a Book

- Endpoint: DELETE /api/books/delete/:id (Replace :id with the Book ID) (EX: http://localhost:3000/api/books/delete/69271c311612e631f0c098e7)



