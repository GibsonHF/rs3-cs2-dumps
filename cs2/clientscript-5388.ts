//
function script5388(): void {
    if ((varbitplayer_27169 == 1)) {
        script8311(2);
    };
    if (((IF_GETHIDE(comp(1473, 13)) == false) || (script6431() == 1))) {  // toplevel_v2_inventory:content_panel_blue
        IF_SETHIDE(true, comp(1473, 13));  // toplevel_v2_inventory:content_panel_blue
        IF_SETHIDE(true, comp(1474, 17));  // toplevel_v2_parent_suboverlay_inventory:content_panel_blue
    } else {
        script12409(96534546);
        IF_SETHIDE(false, comp(1473, 13));  // toplevel_v2_inventory:content_panel_blue
        IF_SETHIDE(false, comp(1474, 17));  // toplevel_v2_parent_suboverlay_inventory:content_panel_blue
    };
    return;
}