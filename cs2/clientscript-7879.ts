//
function script7879(): void {
    if ((IF_GETHIDE(comp(1420, 182)) == false)) {  // acc_create:popups
        IF_SETHIDE(true, comp(1420, 182));  // acc_create:popups
    } else if ((IF_GETHIDE(comp(1420, 143)) == false)) {  // acc_create:com_143
        script15554();
    } else if ((IF_GETHIDE(comp(1420, 181)) == true)) {  // acc_create:policies_btn
        if ((script6431() == 1)) {
            script1188();
        } else {
            IF_SETHIDE(false, comp(1420, 183));  // acc_create:graphics_options
        };
    };
    return;
}