#!/bin/sh
# Prints the Juice MCP auth header for Claude Code (headersHelper), so the key never sits in a config or command line.
printf '%s' "{\"Authorization\": \"Bearer $(cat /home/dara/Code/bench-juice-skill/secrets/juice-key)\"}"
