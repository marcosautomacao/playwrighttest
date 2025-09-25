npm start
docker build -t playwrighttest_v2 .
docker run --rm -it playwrighttest_v6 bash
docker ps -a   # get container ID if it’s still running
docker cp <container_id>:/app/screenshot.png ./screenshot.png