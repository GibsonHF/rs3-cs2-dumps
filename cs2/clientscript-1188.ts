//
function script1188(): void {
    if ((IF_GETHIDE(comp(1420, 179)) == false)) {  // acc_create:graphics_btn
        IF_SETHIDE(true, comp(1420, 179));  // acc_create:graphics_btn
        script1217();
    } else if ((IF_GETHIDE(comp(1420, 163)) == true)) {  // acc_create:settings_icon_layer
        script1217();
    } else {
        script15579();
    };
    return;
}