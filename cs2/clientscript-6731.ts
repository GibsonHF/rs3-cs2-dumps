//
function script6731(int0: number, int1: number): void {
    if ((int0 == 0)) {
        IF_SETHIDE(true, comp(1477, 638));  // toplevel_v2:debuffs_window_background
        IF_SETHIDE(true, comp(1477, 640));  // toplevel_v2:debuffs_window_border
        IF_SETHIDE(true, comp(1477, 642));  // toplevel_v2:combat_status_window_background
        IF_SETHIDE(true, comp(1477, 644));  // toplevel_v2:combat_status_window_border
        if ((int1 == 1)) {
            printmessage("Buff timers will no longer be displayed.");
        };
        return;
    };
    IF_SETHIDE(false, comp(1477, 638));  // toplevel_v2:debuffs_window_background
    IF_SETHIDE(false, comp(1477, 640));  // toplevel_v2:debuffs_window_border
    IF_SETHIDE(false, comp(1477, 642));  // toplevel_v2:combat_status_window_background
    IF_SETHIDE(false, comp(1477, 644));  // toplevel_v2:combat_status_window_border
    if ((int1 == 1)) {
        printmessage("Buff timers will now be displayed.");
    };
    return;
}