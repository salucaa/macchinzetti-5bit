# Percorsi
CSS_SRC_DIR = .
CSS_OUT = $(CSS_SRC_DIR)/style.css

# Elenco dei file in ordine di precedenza
# Aggiungi qui i nuovi file .css man mano che li crei
CSS_FILES = $(CSS_SRC_DIR)/variables.css \
            $(CSS_SRC_DIR)/navbar.css \
            $(CSS_SRC_DIR)/searchbar.css \
            $(CSS_SRC_DIR)/vetrina.css \
            $(CSS_SRC_DIR)/components.css

# Comando di default
all: build

# Unisce i file .css in style.css
build:
	@echo "🛠️  Generazione di style.css..."
	@cat $(CSS_FILES) > $(CSS_OUT)
	@echo "✅ Fatto!"

# Pulisce il file generato
clean:
	rm -f $(CSS_OUT)

