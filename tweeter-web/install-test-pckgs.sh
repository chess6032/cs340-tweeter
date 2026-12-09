#!/usr/bin/env bash
set -e

echo "Installing test dependencies..."

npm install --save-dev jest@29.7.0 \
 jest-environment-jsdom@29.7.0 \
 ts-jest@29.1.1 \
 @types/jest@29.5.8 \
 babel-jest@29.7.0 \
 @babel/core@7.23.3 \
 @babel/preset-env@7.23.3 \
 @babel/preset-typescript@7.23.3 \
 @testing-library/react@14.1.0 \
 @testing-library/jest-dom@6.1.4 \
 @testing-library/user-event@14.5.1 \
 @typestrong/ts-mockito@2.7.12

echo "All dependencies installed."