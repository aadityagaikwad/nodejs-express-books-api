# Node.js Express Books API

A simple RESTful API built with Node.js and Express.js for managing a collection of books. This project demonstrates basic CRUD operations with in-memory data storage.

## Features

- ✅ Create new books
- ✅ Read all books
- ✅ Update existing books
- ✅ Delete books
- ✅ RESTful API design
- ✅ JSON response format

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework for Node.js
- **JavaScript (ES6+)** - Programming language

## Project Structure

```
NodeExpress/
├── controllers/
│   └── bookController.js    # Business logic for book operations
├── routes/
│   └── bookRoutes.js       # API route definitions
├── index.js                # Main application entry point
├── package.json            # Project dependencies and scripts
├── .gitignore             # Git ignore rules
└── README.md              # Project documentation
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd NodeExpress
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   # or
   node index.js
   ```

The server will start on `http://localhost:4000`

## API Endpoints

### Base URL
```
http://localhost:4000/api
```

### Available Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/api/books` | Get all books | None |
| POST | `/api/books` | Create a new book | `{"title": "Book Title", "author": "Author Name"}` |
| PUT | `/api/books/:id` | Update a book by ID | `{"title": "Updated Title", "author": "Updated Author"}` |
| DELETE | `/api/books/:id` | Delete a book by ID | None |

### Sample Data Structure

```json
{
  "id": 1,
  "title": "Book Title",
  "author": "Author Name"
}
```

## API Usage Examples

### 1. Get All Books
```bash
curl http://localhost:4000/api/books
```

### 2. Create a New Book
```bash
curl -X POST http://localhost:4000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title": "The Great Gatsby", "author": "F. Scott Fitzgerald"}'
```

### 3. Update a Book
```bash
curl -X PUT http://localhost:4000/api/books/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Title", "author": "Updated Author"}'
```

### 4. Delete a Book
```bash
curl -X DELETE http://localhost:4000/api/books/1
```

## Response Format

### Success Response
```json
{
  "id": 1,
  "title": "Book Title",
  "author": "Author Name"
}
```

### Error Response
```json
{
  "error": "book not found"
}
```

## Status Codes

- `200 OK` - Successful GET, PUT requests
- `201 Created` - Successful POST request
- `404 Not Found` - Book not found for PUT, DELETE requests

## Development

### Running the Application
```bash
npm start
```

### Testing the API
You can test the API using:
- **curl** (command line)
- **Postman** (GUI tool)
- **Thunder Client** (VS Code extension)
- **Any HTTP client**

## Future Enhancements

- [ ] Add data persistence with a database (MongoDB/PostgreSQL)
- [ ] Add input validation and error handling
- [ ] Implement authentication and authorization
- [ ] Add unit and integration tests
- [ ] Add API documentation with Swagger
- [ ] Implement pagination for book listings
- [ ] Add search and filtering capabilities

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

**Aaditya Ajit Gaikwad**
- GitHub: [@your-github-username](https://github.com/your-github-username)

---

⭐ If you found this project helpful, please give it a star!