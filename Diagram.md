```mermaid
graph TD
A[Client] --> B[Express Server]
B[Express Server] --> C[Logger Middleware]
C[Logger Middleware] --> D[postRoutes]
D[postRoutes] --> E[postController]
E[postController] --> F[postService]
F[postService] --> G[(Database)]
E[postController] --> H[Error Handler]