/**
 * Courbes d'easing partagées — les presets "easeOut"/"easeInOut" de Motion
 * sont trop mous pour un rendu premium ; ces cubic-bezier ont plus de
 * punch à l'entrée et une accélération/décélération plus nette en
 * mouvement continu. Cf. animations.dev (Emil Kowalski).
 */
export const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.77, 0, 0.175, 1];
