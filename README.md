# daylog 🦞

Quick CLI for viewing memory/daylog entries. Perfect for reviewing what you worked on recently.

## Install

```bash
git clone https://github.com/ericandersonopenclaw/daylog.git
cd daylog
npm install -g
```

## Usage

```bash
daylog          # Show yesterday's entry
daylog 7        # Show last 7 days
daylog --today  # Show today's entry
```

## Examples

```bash
# What did I work on recently?
daylog

# Last week's progress
daylog 7

# Today's notes
daylog --today
```

## Where Memory Is Stored

By default, reads from `~/memory/YYYY-MM-DD.md` files.

## License

MIT
