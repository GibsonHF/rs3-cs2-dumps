//
function script8066(int0: number): [number, number] {
    if ((script8292(17, 1) == 1)) {
        if ((varplayer_3936 != int0)) {
            if ((CC_FIND(comp(1783, 20), 29) == 1)) {  // toplevel_v2_parent_suboverlay_questlist_v4:label_category_1
                return [comp(1783, 20), int0];  // toplevel_v2_parent_suboverlay_questlist_v4:label_category_1
            };
            return [struct_getparam(21301, 3509), ((4 * 1) - 1)];
        };
    } else {
        if ((script8292(17, -1) == 1)) {
            return [struct_getparam(21301, 3509), ((4 * 1) - 1)];
        };
        return script8069(17);
    };
    return [comp(-1, 65535), 0];
}