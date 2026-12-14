//
function script21199(): void {
    var int2 = 0;
    var int3 = 0;
    unk11361();
    [int2, int3] = [];
    if ((varclient_8507 == int3)) {
        return;
    };
    if (((varclient_8507 >= 3) && (int3 == 0))) {
        IF_SETONTIMER(callback(), comp(1589, 1));  // plugin_hub_parent_install:status_listener
        int3 = 4;
    };
    var int4 = varclient_8507;
    varclient_8507 = int3;
    switch (int3) {
        case 0: {
            IF_SETHIDE(false, comp(1589, 9));  // plugin_hub_parent_install:prepare_buttons
            IF_SETTEXT("Load dependencies for installation", comp(1589, 14));  // plugin_hub_parent_install:prepare_button
            IF_SETHIDE(true, comp(1589, 15));  // plugin_hub_parent_install:prepare_spinner
            IF_SETHIDE(true, comp(1589, 13));  // plugin_hub_parent_install:install_spinner
            IF_SETENABLED(true, comp(1589, 14));  // plugin_hub_parent_install:prepare_button
            IF_SETHIDE(true, comp(1589, 10));  // plugin_hub_parent_install:install_buttons
            IF_SETENABLED(false, comp(1589, 11));  // plugin_hub_parent_install:install_button
            IF_SETENABLED(false, comp(1589, 12));  // plugin_hub_parent_install:cancel_button
            stack(21202);
            stack(int0);
            IF_SETONBUTTONCLICK("i", 104136718);
            IF_SETONBUTTONCLICK(callback(), 104136715);
            IF_SETONBUTTONCLICK(callback(), 104136716);
            if ((int4 == -1)) {
                stack(int0);
                unk12088();
            };
            break;
        }
        case 1: {
            IF_SETHIDE(false, comp(1589, 9));  // plugin_hub_parent_install:prepare_buttons
            IF_SETTEXT("Loading dependencies...", comp(1589, 14));  // plugin_hub_parent_install:prepare_button
            IF_SETHIDE(false, comp(1589, 15));  // plugin_hub_parent_install:prepare_spinner
            IF_SETHIDE(true, comp(1589, 13));  // plugin_hub_parent_install:install_spinner
            IF_SETENABLED(false, comp(1589, 14));  // plugin_hub_parent_install:prepare_button
            IF_SETHIDE(true, comp(1589, 10));  // plugin_hub_parent_install:install_buttons
            IF_SETENABLED(false, comp(1589, 11));  // plugin_hub_parent_install:install_button
            IF_SETENABLED(false, comp(1589, 12));  // plugin_hub_parent_install:cancel_button
            IF_SETONBUTTONCLICK(callback(), 104136718);
            IF_SETONBUTTONCLICK(callback(), 104136715);
            IF_SETONBUTTONCLICK(callback(), 104136716);
            break;
        }
        case 2: {
            IF_SETHIDE(true, comp(1589, 9));  // plugin_hub_parent_install:prepare_buttons
            IF_SETTEXT("", comp(1589, 14));  // plugin_hub_parent_install:prepare_button
            IF_SETHIDE(true, comp(1589, 15));  // plugin_hub_parent_install:prepare_spinner
            IF_SETHIDE(true, comp(1589, 13));  // plugin_hub_parent_install:install_spinner
            IF_SETENABLED(false, comp(1589, 14));  // plugin_hub_parent_install:prepare_button
            IF_SETHIDE(false, comp(1589, 10));  // plugin_hub_parent_install:install_buttons
            IF_SETENABLED(true, comp(1589, 11));  // plugin_hub_parent_install:install_button
            IF_SETENABLED(true, comp(1589, 12));  // plugin_hub_parent_install:cancel_button
            IF_SETONBUTTONCLICK(callback(), 104136718);
            stack(21203);
            stack(int0);
            stack(int1);
            IF_SETONBUTTONCLICK("ii", 104136715);
            stack(21205);
            stack(int0);
            stack(int1);
            IF_SETONBUTTONCLICK("ii", 104136716);
            stack(int0);
            script21200();
            break;
        }
        case 3: {
            IF_SETHIDE(true, comp(1589, 9));  // plugin_hub_parent_install:prepare_buttons
            IF_SETTEXT("", comp(1589, 14));  // plugin_hub_parent_install:prepare_button
            IF_SETHIDE(true, comp(1589, 15));  // plugin_hub_parent_install:prepare_spinner
            IF_SETHIDE(false, comp(1589, 13));  // plugin_hub_parent_install:install_spinner
            script9525(104136717, 4, -1);
            IF_SETENABLED(false, comp(1589, 14));  // plugin_hub_parent_install:prepare_button
            IF_SETHIDE(false, comp(1589, 10));  // plugin_hub_parent_install:install_buttons
            IF_SETTEXT("Installing...", comp(1589, 11));  // plugin_hub_parent_install:install_button
            IF_SETENABLED(false, comp(1589, 11));  // plugin_hub_parent_install:install_button
            IF_SETENABLED(true, comp(1589, 12));  // plugin_hub_parent_install:cancel_button
            IF_SETONBUTTONCLICK(callback(), 104136718);
            IF_SETONBUTTONCLICK(callback(), 104136715);
            stack(21205);
            stack(int0);
            stack(int1);
            IF_SETONBUTTONCLICK("ii", 104136716);
            script14947(int0, 1);
            break;
        }
        case 4: {
            IF_SETHIDE(true, comp(1589, 9));  // plugin_hub_parent_install:prepare_buttons
            IF_SETTEXT("", comp(1589, 14));  // plugin_hub_parent_install:prepare_button
            IF_SETHIDE(true, comp(1589, 15));  // plugin_hub_parent_install:prepare_spinner
            IF_SETHIDE(true, comp(1589, 13));  // plugin_hub_parent_install:install_spinner
            IF_SETENABLED(false, comp(1589, 14));  // plugin_hub_parent_install:prepare_button
            IF_SETHIDE(true, comp(1589, 10));  // plugin_hub_parent_install:install_buttons
            IF_SETENABLED(false, comp(1589, 11));  // plugin_hub_parent_install:install_button
            IF_SETENABLED(false, comp(1589, 12));  // plugin_hub_parent_install:cancel_button
            IF_SETONBUTTONCLICK(callback(), 104136718);
            IF_SETONBUTTONCLICK(callback(), 104136715);
            IF_SETONBUTTONCLICK(callback(), 104136716);
            stack(int0);
            script21201();
            script21206();
            break;
        }
    };
    return;
}