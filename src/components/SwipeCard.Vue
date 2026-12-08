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

    mounted() {
        window.addEventListener("keydown", this.onKeydown)
    },

    beforeUnmount() {
        window.removeEventListener("keydown", this.onKeydown);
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
        },


        onKeydown(e) {
            // Ignorera nedhållen tangent, pågående dragning och redan besvarat kort
            if (e.repeat || this.dragging || this.flying) return;
            // Stör inte textfält eller kortkommandon som Alt+vänsterpil
            if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
            if (e.target.closest?.("input, textarea, select")) return;

            const keys = {
                ArrowRight: "ja",
                ArrowLeft: "nej",
                ArrowDown: "vet_ej"
            };

            const dir = keys[e.key];
            if (!dir) return;
            e.preventDefault();
            this.fly(dir);
        }
    }
};
</script>

<style scoped>
.card {
    touch-action: none;
    user-select: none;
}

</style>