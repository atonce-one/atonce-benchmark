.PHONY: test score

DS ?= design-systems/ivi-ios-3
SYSTEM ?= atonce
SCREENS ?= runs/$(SYSTEM)
TASKS ?= tasks
JUDGE ?=
RUN = docker compose run --rm --build benchmark

test:
	$(RUN) sh -c "uv run ruff check . && uv run ruff format --check . && uv run pyright && uv run pytest -q"

score:
	$(RUN) uv run python -m benchmark score --ds $(DS) --screens $(SCREENS) --system $(SYSTEM) --out outputs $(if $(TASKS),--tasks $(TASKS),) $(if $(JUDGE),--judge,)
