//
function script12354(): void {
    if ((varclient_5181 >= DATE_RUNEDAY())) {
        varclient_5181 = 0;
        IF_SETHIDE(true, comp(744, 269));  // loginscreen:left_border_1
    } else {
        varclient_5181 = (DATE_RUNEDAY() + 90);
        IF_SETHIDE(false, comp(744, 269));  // loginscreen:left_border_1
    };
    return;
}