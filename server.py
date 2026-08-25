import http.server
import socketserver
import os

PORT = 8000

# Make sure Python starts the server
# from the project folder.

os.chdir(
    os.path.dirname(
        os.path.abspath(__file__)
    )
)


class MyServer(
    http.server.SimpleHTTPRequestHandler
):
    pass


print(
    "======================================"
)

print(
    " Smart Student Study Planner"
)

print(
    "======================================"
)

print(
    "Server running at:"
)

print(
    "http://localhost:8000"
)

print(
    "Press Ctrl + C to stop the server."
)

print(
    "======================================"
)


with socketserver.TCPServer(
    ("", PORT),
    MyServer
) as server:

    server.serve_forever()