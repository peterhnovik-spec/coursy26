<template>
    <div
        class="card"
        @pointerdown="start"
        @pointermove="move"
        @pointerup="end"
        @pointercancel="end"
    >
        <slot />
    </div>
</template>

<script>
const THRESHOLD = 100;

export default {
    name: "SwipeCard",
    emits: ["swiped"],
    data() {
        return {
            startX: 0,
            startY: 0,
            dx: 0,
            dy: 0,
            dragging: false,
            flying: false
        };
    },

    computed: {
        direction() {
            const horizontal = Math.abs(this.dx) > Math.abs(this.dy);
            if (horizontal && this.dx > THRESHOLD) return "ja";
            if (horizontal && this.dx < -THRESHOLD) return "nej";
            if (!horizontal && this.dy < -THRESHOLD) return "vet_ej";
            return null;
        }
    },

    methods: {
        start(e) {
            // NYTT: hindrar ny dragning om kortet redan har registrerat ett svep
            if (this.flying) return;
            if (e.target.closest("button")) return;

            this.dragging = true;
            this.startX = e.clientX;
            this.startY = e.clientY;

            e.currentTarget.setPointerCapture(e.pointerId);
        },

        move(e) {
            if (!this.dragging) return;
            this.dx = e.clientX - this.startX;
            this.dy = e.clientY - this.startY;
        },

        // NYTT: parameter `e` tillagd för att släppa pointer capture
        end(e) {
            // ÄNDRAT: kolon (`:`) ersatt med semikolon (`;`)
            if (!this.dragging) return;
            this.dragging = false;

            // NYTT: släpper pointer capture om det är aktivt
            if (e.currentTarget?.hasPointerCapture?.(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
            }

            if (this.direction) {
                this.fly(this.direction);
            } else {
                this.dx = 0;
                this.dy = 0;
            }
        },

        fly(dir) {
            // NYTT: markerar att svepet är klart och skickar riktningen utan förflyttning
            this.flying = true;
            this.$emit("swiped", dir);
        }
    }
};
</script>

<style scoped>
/* NYTT: Matchar layout, färgvariabler och rundning från QuestionComponent */
.card {
    display: block;
    width: 100%;
    padding: 1.5rem;
    border: none;
    border-radius: 0.5rem;
    background-color: var(--theme-bg-color);
    color: var(--theme-fg-color);
    font-family: 'Playfair Display', Georgia, serif;
    cursor: grab;
    touch-action: none;
    user-select: none;
}

.card:active {
    cursor: grabbing;
}

/* NYTT: Stilar knappar inuti <slot /> på samma sätt som i QuestionComponent */
.card :deep(button) {
    display: block;
    width: 100%;
    margin: 0 0 1rem;
    padding: 1rem 1.5rem;
    border: none;
    border-radius: 0.5rem;
    background-color: var(--theme-fg-color);
    color: var(--theme-bg-color);
    cursor: pointer;
}

.card :deep(button:last-child) {
    margin-bottom: 0;
}

</style>