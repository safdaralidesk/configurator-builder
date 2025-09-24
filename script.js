document.addEventListener('DOMContentLoaded', () => {

    // --- DATA ---
    const faceplateColors = [
        '#8B0000', '#A52A2A', '#B22222', '#DC143C', '#FF0000', '#FF6347', '#FF7F50', '#FF4500',
        '#006400', '#556B2F', '#808000', '#2E8B57', '#3CB371', '#90EE90', '#008080', '#4682B4',
        '#191970', '#000080', '#0000CD', '#8A2BE2', '#4B0082', '#800080', '#DA70D6', '#FFC0CB',
        '#D2B48C', '#F5DEB3', '#A0522D', '#CD853F', '#D2691E', '#8B4513', '#696969', '#808080'
    ];

    const textColors = [
        '#FFFFFF', '#F5F5F5', '#DCDCDC', '#D3D3D3', '#C0C0C0', '#A9A9A9', '#808080', '#696969',
        '#000000', '#FFFF00', '#ADFF2F', '#00FF00', '#00FA9A', '#7CFC00', '#32CD32', '#98FB98'
    ];

    const pictograms = ['🚻', '🚹', '🚺', '♿', '🚶', '🚭', '🚼', '🛗', ' Stairs', ' Escalator'];


    const defaultConfig = {
        faceplateColor: '#365a5a',
        textColor: '#FFFFFF',
        pictogram: '🚻',
        customText: 'CUSTOM',
        quantity: 1,
        mounting: 'none',
    };

    let currentConfig = { ...defaultConfig };

    const basePrice = 57.29;

    // --- DOM ELEMENTS ---
    const moreDesignsBtn = document.getElementById('more-designs-btn');
    const signPreview = document.querySelector('.sign-preview');
    const pictogramPreview = document.querySelector('.pictogram-preview');
    const textPreview = document.querySelector('.text-preview');
    const resetButton = document.querySelector('.reset-button');
    const faceplatePalette = document.getElementById('faceplate-colors');
    const textPalette = document.getElementById('text-colors');
    const pictogramSelection = document.getElementById('pictogram-options');
    const customTextInput = document.getElementById('custom-text');
    const quantityInput = document.getElementById('quantity');
    const mountingOptions = document.querySelectorAll('.mounting-option');
    const unitPriceDisplay = document.getElementById('unit-price');
    const totalPriceDisplay = document.getElementById('total-price');

    // --- FUNCTIONS ---

    function populateOptions() {
        // Faceplate Colors
        faceplateColors.forEach(color => {
            const swatch = createColorSwatch(color);
            swatch.addEventListener('click', () => {
                currentConfig.faceplateColor = color;
                updateSelection(faceplatePalette, swatch);
                updatePreview();
            });
            faceplatePalette.appendChild(swatch);
        });

        // Text Colors
        textColors.forEach(color => {
            const swatch = createColorSwatch(color);
            swatch.addEventListener('click', () => {
                currentConfig.textColor = color;
                updateSelection(textPalette, swatch);
                updatePreview();
            });
            textPalette.appendChild(swatch);
        });

        // Pictograms
        pictograms.forEach(p => {
            const picto = document.createElement('div');
            picto.className = 'pictogram-option';
            picto.textContent = p;
            picto.addEventListener('click', () => {
                currentConfig.pictogram = p;
                updateSelection(pictogramSelection, picto);
                updatePreview();
            });
            pictogramSelection.appendChild(picto);
        });
    }

    function createColorSwatch(color) {
        const swatch = document.createElement('div');
        swatch.className = 'color-swatch';
        swatch.style.backgroundColor = color;
        return swatch;
    }

    function updateSelection(container, newSelection) {
        const selected = container.querySelector('.selected');
        if (selected) {
            selected.classList.remove('selected');
        }
        newSelection.classList.add('selected');
    }

    function updatePreview() {
        signPreview.style.backgroundColor = currentConfig.faceplateColor;
        pictogramPreview.style.color = currentConfig.textColor;
        textPreview.style.color = currentConfig.textColor;

        pictogramPreview.textContent = currentConfig.pictogram;
        textPreview.textContent = currentConfig.customText || " ";
    }

    function updatePrice() {
        // For now, price is static per unit
        const unitPrice = basePrice;
        const total = unitPrice * currentConfig.quantity;

        unitPriceDisplay.textContent = `$${unitPrice.toFixed(2)}`;
        totalPriceDisplay.textContent = `$${total.toFixed(2)}`;
    }

    function resetConfiguration() {
        currentConfig = { ...defaultConfig };

        customTextInput.value = '';
        quantityInput.value = 1;

        // Reset visual selections
        updateSelection(faceplatePalette, faceplatePalette.children[0]);
        updateSelection(textPalette, textPalette.children[0]);
        updateSelection(pictogramSelection, pictogramSelection.children[0]);

        // Specifically select the 'NONE' option on reset
        const mountingContainer = document.querySelector('.mounting-options');
        const noneOption = Array.from(mountingContainer.children).find(child => child.textContent.trim() === 'NONE');
        if (noneOption) {
            updateSelection(mountingContainer, noneOption);
        }

        updatePreview();
        updatePrice();
    }


    // --- EVENT LISTENERS ---
    moreDesignsBtn.addEventListener('click', () => {
        alert('This feature is not yet implemented.');
    });

    customTextInput.addEventListener('input', (e) => {
        currentConfig.customText = e.target.value.toUpperCase();
        updatePreview();
    });

    quantityInput.addEventListener('input', (e) => {
        currentConfig.quantity = parseInt(e.target.value, 10) || 1;
        updatePrice();
    });

    resetButton.addEventListener('click', resetConfiguration);

    mountingOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            currentConfig.mounting = opt.querySelector('span') ? 'none' : 'hardware';
            updateSelection(document.querySelector('.mounting-options'), opt);
            // In a real app, this might affect the price
        });
    });


    // --- INITIALIZATION ---
    populateOptions();
    updatePreview();
    updatePrice();

    // Set initial selected states for palettes
    faceplatePalette.children[0].classList.add('selected');
    textPalette.children[0].classList.add('selected');
    pictogramSelection.children[0].classList.add('selected');

});