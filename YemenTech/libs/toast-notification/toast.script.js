// Toast Notification Library
class ToastNotification {
    constructor(options = {}) {
        this.defaultOptions = {
            text: "Notification",
            duration: 3000,
            gravity: "top",
            position: "right",
            backgroundColor: "linear-gradient(135deg, #73a5ff, #5477f5)",
            className: "",
            close: false,
            callback: null,
            onClick: null
        };

        this.options = { ...this.defaultOptions, ...options };
        this.toast = null;
    }

    showToast() {
        // Create toast element
        this.toast = document.createElement('div');
        this.toast.className = 'toastify ${ this.options.className }';
        this.toast.style.background = this.options.backgroundColor;

        // Set content
        this.toast.innerHTML = this.options.text;

        // Add close button if enabled
        if (this.options.close) {
            const closeBtn = document.createElement('button');
            closeBtn.className = 'toast-close';
            closeBtn.innerHTML = '×';
            closeBtn.onclick = () => this.hideToast();
            this.toast.appendChild(closeBtn);
        }

        // Set position
        this.setPosition();

        // Add to document
        document.body.appendChild(this.toast);

        // Add animation class
        this.addAnimation();

        // Auto hide after duration
        if (this.options.duration > 0) {
            setTimeout(() => this.hideToast(), this.options.duration);
        }

        // Add click event
        if (this.options.onClick) {
            this.toast.onclick = this.options.onClick;
        }

        // Call callback function
        if (this.options.callback) {
            this.options.callback();
        }

        return this.toast;
    }

    setPosition() {
        // Remove existing position classes
        this.toast.classList.remove('toastify-top', 'toastify-bottom', 'toastify-left', 'toastify-right', 'toastify-center');

        // Set vertical position
        if (this.options.gravity === 'top') {
            this.toast.classList.add('toastify-top');
            this.toast.style.top = '15px';
        } else {
            this.toast.classList.add('toastify-bottom');
            this.toast.style.bottom = '15px';
        }

        // Set horizontal position
        if (this.options.position === 'left') {
            this.toast.classList.add('toastify-left');
            this.toast.style.left = '15px';
        } else if (this.options.position === 'center') {
            this.toast.classList.add('toastify-center');
        } else {
            this.toast.classList.add('toastify-right');
            this.toast.style.right = '15px';
        }
    }

    addAnimation() {
        // Remove existing animation classes
        this.toast.classList.remove(
            'toastify-slide-in-right',
            'toastify-slide-in-left',
            'toastify-slide-in-top',
            'toastify-slide-in-bottom'
        );

        // Add appropriate animation
        if (this.options.gravity === 'top') {
            this.toast.classList.add('toastify-slide-in-top');
        } else {
            this.toast.classList.add('toastify-slide-in-bottom');
        }

        // Force reflow for animation
        this.toast.offsetHeight;

        // Show toast
        this.toast.classList.add('on');
    }

    hideToast() {
        if (this.toast && this.toast.parentNode) {
            this.toast.classList.remove('on');
            setTimeout(() => {
                if (this.toast && this.toast.parentNode) {
                    this.toast.parentNode.removeChild(this.toast);
                }
            }, 500);
        }
    }

    updateContent(newText) {
        if (this.toast) {
            const textNode = this.toast.childNodes[0];
            if (textNode && textNode.nodeType === 3) {
                textNode.textContent = newText;
                } else {
                this.toast.innerHTML = newText + (this.options.close ? '<button class="toast-close">×</button>' : '');
            }
        }
    }
}

// Global function for easy access
function showToast(options) {
    const toast = new ToastNotification(typeof options === 'string' ? { text: options } : options);
    return toast.showToast();
}

// Pre-defined notification types
function showSuccess(message, options = {}) {
    return showToast({
        text: message,
        backgroundColor: "linear-gradient(135deg, #4CAF50, #45a049)",
        className: "toastify-success",
        ...options
    });
}

function showError(message, options = {}) {
    return showToast({
        text: message,
        backgroundColor: "linear-gradient(135deg, #ff5f5f, #d32f2f)",
        className: "toastify-error",
        ...options
    });
}

function showWarning(message, options = {}) {
    return showToast({
        text: message,
        backgroundColor: "linear-gradient(135deg, #ff9800, #f57c00)",
        className: "toastify-warning",
        ...options
    });
}

function showInfo(message, options = {}) {
    return showToast({
        text: message,
        backgroundColor: "linear-gradient(135deg, #2196F3, #1976D2)",
        className: "toastify-info",
        ...options
    });
}

// jQuery plugin support (if jQuery is available)
if (typeof jQuery !== 'undefined') {
    jQuery.fn.showToast = function(options) {
        return showToast({
            text: this.text(),
            ...options
        });
    };
}

// AMD and CommonJS support
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ToastNotification,
        showToast,
        showSuccess,
        showError,
        showWarning,
        showInfo
    };
}

// Global exposure
window.ToastNotification = ToastNotification;
window.showToast = showToast;
window.showSuccess = showSuccess;
window.showError = showError;
window.showWarning = showWarning;
window.showInfo = showInfo;