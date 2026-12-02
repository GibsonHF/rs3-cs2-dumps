//
function script21460(): void {
    var string0 = "Open Grouping System.";
    var int0 = 37626 as graphic;
    IF_SETONMOUSEREPEAT(callback(script8799, string0, -2147483645, -1), comp(1519, 87));  // group_child:find_content_button_active
    IF_SETONMOUSEREPEAT(callback(script8799, string0, -2147483645, -1), comp(1520, 59));  // group_child_dropdown:find_content_button_active
    IF_SETONMOUSEREPEAT(callback(script8799, string0, -2147483645, -1), comp(1528, 89));  // toplevel_v2_parent_suboverlay_group:find_content_button_active
    IF_SETGRAPHIC(int0, comp(1519, 45));  // group_child:find_content_button
    IF_SETGRAPHIC(int0, comp(1520, 60));  // group_child_dropdown:find_content_button
    IF_SETGRAPHIC(int0, comp(1528, 90));  // toplevel_v2_parent_suboverlay_group:find_content_button
    IF_SETOP(1, "Open Grouping System", comp(1519, 87));  // group_child:find_content_button_active
    IF_SETOP(1, "Open Grouping System", comp(1520, 59));  // group_child_dropdown:find_content_button_active
    IF_SETOP(1, "Open Grouping System", comp(1528, 89));  // toplevel_v2_parent_suboverlay_group:find_content_button_active
    return;
}