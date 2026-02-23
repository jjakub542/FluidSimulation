(ns main.core)

(defonce state (atom {:x 100}))

(defn draw! [ctx]
  (let [{:keys [x]} @state]
    (set! (.-fillStyle ctx) "white")
    (.clearRect ctx 0 0 800 600)
    (.beginPath ctx)
    (.arc ctx x 300 40 0 (* 2 Math/PI))
    (.fill ctx)))

(defn tick! [ctx]
  (swap! state update :x (fn [x] (mod (+ x 2) 800)))
  (draw! ctx)
  (js/requestAnimationFrame #(tick! ctx)))

(defn init []
  (let [canvas (.getElementById js/document "canvas")
        ctx (.getContext canvas "2d")]
    (tick! ctx)))
