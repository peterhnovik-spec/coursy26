<template>
  <div
    class="card"
    :class="{ 'is-dragging': dragging, 'is-flying': flying }"
    :style="cardStyle"
    @pointerdown="start"
    @pointermove="move"
    @pointerup="end"
    @pointercancel="end"
  >
    <slot />
     <span class="stamp like" :style="{ opacity: likeOpacity }">♥</span>
    <span class="stamp nope" :style="{ opacity: nopeOpacity }">×</span>
    <span class="stamp unsure" :style="{ opacity: unsureOpacity }">?</span>
  </div>
</template>

<script>
const THRESHOLD = 100;
const FLY_DISTANCE = 600;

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
      flying: false,
      _flyTimer: null
    };
  },

  computed: {
    direction() {
      const horizontal = Math.abs(this.dx) > Math.abs(this.dy);
      if (horizontal && this.dx > THRESHOLD) return "ja";
      if (horizontal && this.dx < -THRESHOLD) return "nej";
      if (!horizontal && this.dy > THRESHOLD) return "vet_ej";
      return null;
    },

    likeOpacity() {
  if (Math.abs(this.dx) < Math.abs(this.dy)) return 0;     
  return Math.min(1, Math.max(0, this.dx / THRESHOLD));    
},
nopeOpacity() {
  if (Math.abs(this.dx) < Math.abs(this.dy)) return 0;
  return Math.min(1, Math.max(0, -this.dx / THRESHOLD));   
},
unsureOpacity() {
  if (Math.abs(this.dx) > Math.abs(this.dy)) return 0;     
  return Math.min(1, Math.max(0, this.dy / THRESHOLD));    
},


    cardStyle() {
      const rotate = Math.max(-18, Math.min(18, this.dx * 0.08));
      const opacity = this.flying ? 0 : 1;
      return {
        transform: `translate3d(${this.dx}px, ${this.dy}px, 0) rotate(${rotate}deg)`,
        opacity
      };
    }
  },

  mounted() {
    window.addEventListener("keydown", this.onKeydown);
  },

  beforeUnmount() {
    window.removeEventListener("keydown", this.onKeydown);
    clearTimeout(this._flyTimer);
  },

  methods: {
    start(e) {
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

    end(e) {
      if (!this.dragging) return;
      this.dragging = false;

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
      if (this.flying) return;
      this.flying = true;

      if (dir === "ja") {
        this.dx = FLY_DISTANCE;
      } else if (dir === "nej") {
        this.dx = -FLY_DISTANCE;
      } else if (dir === "vet_ej") {
        this.dy = FLY_DISTANCE;
      }

      this._flyTimer = setTimeout(() => {
        this.$emit("swiped", dir);
      }, 220);
    },

    onKeydown(e) {
      if (e.repeat || this.dragging || this.flying) return;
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
  position: relative;
  touch-action: none;
  user-select: none;
  will-change: transform, opacity;
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.card.is-dragging {
  transition: none;
  cursor: grabbing;
}

.card.is-flying {
  pointer-events: none;
  transition: transform 0.22s ease-out, opacity 0.22s ease-out;
}
.stamp {
  position: absolute;
  top: 1.5rem;
  font-size: 3rem;
  pointer-events: none;
}

.like {
  left: 1.5rem;
  color: var(--theme-bg-color);
}

.nope {
  right: 1.5rem;
  color: #656565;
}

.unsure {
  left: 50%;
  transform: translateX(-50%);
  color: #656565;
}
</style>