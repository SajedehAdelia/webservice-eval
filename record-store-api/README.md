# Record Store API

A simple API for managing a record store's inventory and artists.

## Setup

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Variables**:
    Create a `.env` file (copied from `.env.example` if available) with:
    ```
    PORT=3000
    DB_URL=mongodb://localhost:27017/record-store
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

## Database & Models

The API uses two main models:
- **Vinyl**: Represents a record album. Contains title, price, year, condition, etc. Linked to a Group (Artist).
- **Group**: Represents an **Artist** or **Band**. Contains name, members, genre, etc.

For a detailed view of the fields and validation rules, see [docs/schema.md](docs/schema.md).

## API Testing

This project includes a [Bruno](https://www.usebruno.com/) collection in the `bruno/` directory for testing the API.

1.  Open Bruno.
2.  Click "Open Collection".
3.  Select the `bruno` folder in this project.
4.  Select the `Local` environment.

## API Endpoints

### Vinyls
- `GET /vinyls`: List all vinyls. Supports filtering:
    - `?price=30` (Less than or equal to 30)
    - `?group=Daft Punk` (Search by artist name)
    - `?genre=Electro` (Search by artist genre)
- `GET /vinyls/:id`: Get a single vinyl.
- `POST /vinyls`: Create a vinyl (Gérant only).
- `PUT /vinyls/:id`: Update a vinyl (Gérant & Disquaire).
- `DELETE /vinyls/:id`: Delete a vinyl (Gérant only - implied for Disquaire restriction).

### Groups
- `GET /groups`: List all groups.
- `GET /groups/:id`: Get a single group.
- `GET /groups/:id/vinyls`: Get all vinyls for a specific group (Sub-resource).
- `POST /groups`: Create a group (Gérant only).
- `PUT /groups/:id`: Update a group (Gérant & Disquaire).
- `DELETE /groups/:id`: Delete a group (Gérant only).

## Authentication (RBAC)
The API supports Role-Based Access Control via headers:
- `X-Role` or `x-user-role` or `Authorization`
- **Values**:
    - `gerant`: Full CRUD access.
    - `disquaire`: Read and Update access only.

