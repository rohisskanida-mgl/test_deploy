# Use Bun official image
FROM oven/bun:1

# Set working dir
WORKDIR /usr/src/app

# Copy package.json & lock first (cache deps)
COPY package.json bun.lockb* ./

# Install dependencies
RUN bun install --frozen-lockfile

# Copy the rest of the source
COPY . .

# Expose 8000 (fallback, Render overrides with PORT env)
ENV PORT=8000
EXPOSE 8000

# Start the app
CMD ["bun", "run", "start"]
