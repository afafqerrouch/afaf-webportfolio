/**
 * Plant een taak voor het volgende schermbeeld (requestAnimationFrame).
 * Vraag je het tien keer in hetzelfde beeld, dan loopt de taak toch maar één keer.
 */
export function maakFrameplanner(taak) {
    let isGepland = false;
    return () => {
        if (isGepland)
            return;
        isGepland = true;
        requestAnimationFrame(() => {
            isGepland = false;
            taak();
        });
    };
}
