#FROM ubuntu:latest
# Use a lightweight, official Node image
FROM node:24-slim AS base

#You should probably replace this
LABEL authors="Mess & Lucas"

# Set the working directory
WORKDIR /usr/src/app

# Copy package management files
COPY package*.json ./

# Install dependencies (use npm ci for reliable builds)
RUN npm install

# Copy the rest of your application code
COPY backend .

# Expose your application port
EXPOSE 3000

# Command to run your backend
CMD ["npm", "start"]
