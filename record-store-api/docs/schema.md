# Database Schema

## Vinyl

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique identifier |
| `title` | String | Title of the vinyl |
| `artist` | ObjectId | Reference to `Group` |
| `year` | Number | Release year (min: 0) |
| `price` | Number | Price in EUR (min: 0) |
| `condition` | String | Condition ('neuf', 'bon', 'usé') |
| `description` | String | Optional description |
| `stock` | Number | Quantity in stock |
| `createdAt` | Date | Timestamp |
| `updatedAt` | Date | Timestamp |

## Group (Artist/Band)

| Field | Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique identifier |
| `name` | String | Name of the group/artist |
| `members` | [String] | List of member names |
| `formedYear` | Number | Year formed |
| `active` | Boolean | Is the group currently active |
| `genre` | String | Musical genre |
| `createdAt` | Date | Timestamp |
| `updatedAt` | Date | Timestamp |
