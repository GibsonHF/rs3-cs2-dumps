//
function script13768(): void {
    var int0 = 0;
    if (((varbitplayer_21682 == 0) || (script2117() <= 0))) {
        int0 = 1;
    };
    IF_SETHIDE(int0, comp(1436, 199));  // toplevel_v2_parent_suboverlay_action_bar:left_edge
    IF_SETHIDE(int0, comp(1436, 201));  // toplevel_v2_parent_suboverlay_action_bar:right_edge
    IF_SETHIDE(int0, comp(1436, 202));  // toplevel_v2_parent_suboverlay_action_bar:top_edge
    IF_SETHIDE(int0, comp(1436, 200));  // toplevel_v2_parent_suboverlay_action_bar:bottom_edge
    if ((int0 == 1)) {
        return;
    };
    var int1 = (MULTIPLY(script2117((36 + 2))) - 2);
    var int2 = 2;
    IF_SETPOSITION(0, 0, 0, 0, comp(1436, 199));  // toplevel_v2_parent_suboverlay_action_bar:left_edge
    IF_SETSIZE(int2, (36 + 2), 0, 0, comp(1436, 199));  // toplevel_v2_parent_suboverlay_action_bar:left_edge
    IF_SETPOSITION(int1, 0, 0, 0, comp(1436, 201));  // toplevel_v2_parent_suboverlay_action_bar:right_edge
    IF_SETSIZE(int2, (36 + 2), 0, 0, comp(1436, 201));  // toplevel_v2_parent_suboverlay_action_bar:right_edge
    IF_SETPOSITION(0, 0, 0, 0, comp(1436, 202));  // toplevel_v2_parent_suboverlay_action_bar:top_edge
    IF_SETSIZE(int1, int2, 0, 0, comp(1436, 202));  // toplevel_v2_parent_suboverlay_action_bar:top_edge
    IF_SETPOSITION(0, 36, 0, 0, comp(1436, 200));  // toplevel_v2_parent_suboverlay_action_bar:bottom_edge
    IF_SETSIZE(int1, int2, 0, 0, comp(1436, 200));  // toplevel_v2_parent_suboverlay_action_bar:bottom_edge
    return;
}