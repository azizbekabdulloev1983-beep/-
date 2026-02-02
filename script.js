class CalculatorApp {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.state = '';
        this.init();
    }

    init() {
        this.renderLayout();
        this.bindEvents();
    }

    renderLayout() {
        this.container.innerHTML = `
            <input type="text" class="display-unit" id="res-view" readonly value="0">
            <div class="grid-layout" id="keypad"></div>
        `;

        const keys = [
            ['C', 'special-btn'], ['DEL', ''], ['/', 'op-btn'], ['*', 'op-btn'],
            ['7', ''], ['8', ''], ['9', ''], ['-', 'op-btn'],
            ['4', ''], ['5', ''], ['6', ''], ['+', 'op-btn'],
            ['1', ''], ['2', ''], ['3', ''], ['=', 'op-btn'],
            ['0', ''], ['.', '']
        ];

        const keypad = document.getElementById('keypad');
        keys.forEach(([label, cssClass]) => {
            const btn = document.createElement('button');
            btn.textContent = label;
            if (cssClass) btn.classList.add(cssClass);
            btn.dataset.value = label;
            keypad.appendChild(btn);
        });
    }

    bindEvents() {
        this.container.addEventListener('click', (e) => {
            if (e.target.tagName !== 'BUTTON') return;
            const val = e.target.dataset.value;
            this.processInput(val);
        });
    }

    processInput(val) {
        const view = document.getElementById('res-view');

        if (val === 'C') {
            this.state = '';
        } else if (val === 'DEL') {
            this.state = this.state.slice(0, -1);
        } else if (val === '=') {
            try {
            
                this.state = String(new Function(`return ${this.state || 0}`)());
            } catch {
                this.state = 'Error';
                setTimeout(() => this.processInput('C'), 1000);
            }
        } else {
            this.state += val;
        }

        view.value = this.state || '0';
    }
}

const calc = new CalculatorApp('app');