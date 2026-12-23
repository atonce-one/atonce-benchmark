.PHONY: test score gallery

DS ?= design-systems/ivi-ios-3
SYSTEM ?= atonce
RUN_ID ?=
SCREENS ?= runs/$(RUN_ID)/$(SYSTEM)
TASKS ?= tasks
JUDGE ?=
RUN = docker compose run --rm --build benchmark
NEEDS_RUN_ID = $(if $(RUN_ID),,$(error set RUN_ID to a folder name under runs/, as in make $@ RUN_ID=<run>))

test:
	$(RUN) sh -c "uv run ruff check . && uv run ruff format --check . && uv run pyright && uv run pytest -q"

score:
	$(NEEDS_RUN_ID)
	$(RUN) uv run python -m benchmark score --ds $(DS) --screens $(SCREENS) --system $(SYSTEM) --out outputs/$(RUN_ID) $(if $(TASKS),--tasks $(TASKS),) $(if $(JUDGE),--judge,)

gallery:
	$(NEEDS_RUN_ID)
	$(RUN) uv run python -m benchmark gallery runs/$(RUN_ID)
