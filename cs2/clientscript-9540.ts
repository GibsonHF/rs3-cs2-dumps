//
function script9540(): void {
    if ((IF_GETHIDE(comp(274, 145)) == true)) {  // escape_menu_mobile:settings_click_close
        IF_SETHIDE(false, comp(274, 145));  // escape_menu_mobile:settings_click_close
    } else {
        IF_SETHIDE(true, comp(274, 145));  // escape_menu_mobile:settings_click_close
    };
    return;
}