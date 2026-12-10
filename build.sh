#!/bin/bash

TAG=$(date +"build-%y%m%d-%H%M%S")-$(git rev-parse --short HEAD)

echo "Starting Docker build with tag $TAG"

docker build -t docker.marcdif.com/backflip-website:$TAG -f Dockerfile .

echo "Pushing to docker.marcdif.com/backflip-website:$TAG"

docker push docker.marcdif.com/backflip-website:$TAG

echo "Done!"
