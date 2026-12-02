//
function script11352(): void {
    if ((IF_GETHIDE(comp(1311, 595)) == true)) {  // mtxmgt:familiar_override_checkbox
        IF_SETHIDE(false, comp(1311, 595));  // mtxmgt:familiar_override_checkbox
    } else {
        IF_SETHIDE(true, comp(1311, 595));  // mtxmgt:familiar_override_checkbox
    };
    script11354();
    return;
}