# Permette a make di trovare git-cliff installato con cargo
export PATH := $(HOME)/.cargo/bin:$(PATH)

changelog:
	git-cliff -o docs/CHANGELOG.md

.PHONY: changelog
