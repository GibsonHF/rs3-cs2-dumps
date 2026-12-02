//
function script14983(int0: number, int1: number): void {
    if ((int0 == comp(1473, 18))) {  // toplevel_v2_inventory:premium_currency_slot_layer
        var int0 = comp(1473, 13);  // toplevel_v2_inventory:content_panel_blue
    } else {
        int0 = comp(1474, 17);  // toplevel_v2_parent_suboverlay_inventory:content_panel_blue
    };
    switch (int1) {
        case 1: {
            IF_SETSIZE(0, 44, 1, 0, int0);
            break;
        }
        case 2: {
            IF_SETSIZE(0, 80, 1, 0, int0);
            break;
        }
        default: {
            IF_SETSIZE(0, 117, 1, 0, int0);
            break;
        }
    };
    IF_SETSIZE(0, 0, 1, 1, comp(1473, 18));  // toplevel_v2_inventory:premium_currency_slot_layer
    IF_SETSIZE(0, 0, 1, 1, comp(1474, 22));  // toplevel_v2_parent_suboverlay_inventory:premium_currency_slot_layer
    return;
}