//
function script21805(): void {
    if (((script6431() == 1) || (script15532(0) == 0))) {
        return;
    };
    var int2 = script10405(1004);
    var int3 = struct_getparam(int2, 3503);
    if ((int3 != comp(-1, 65535))) {
        IF_SETHIDE(script6430(int0), int3);
    };
    if ((script15536() == 6)) {
        if ((varbitplayer_39917 >= 42)) {
            IF_SETHIDE(false, comp(1465, 22));  // toplevel_v2_minimap:world_map_layer
        } else {
            IF_SETHIDE(true, comp(1465, 22));  // toplevel_v2_minimap:world_map_layer
        };
    } else {
        IF_SETHIDE(true, comp(1465, 22));  // toplevel_v2_minimap:world_map_layer
    };
    IF_SETHIDE(true, comp(1465, 28));  // toplevel_v2_minimap:xp_tracker
    IF_SETHIDE(true, comp(1465, 26));  // toplevel_v2_minimap:slayer_counter
    IF_SETHIDE(true, comp(1319, 10));  // toplevel_v2_minimap_classic:xp_tracker
    IF_SETHIDE(true, comp(1319, 9));  // toplevel_v2_minimap_classic:slayer_counter
    IF_SETHIDE(true, comp(1465, 23));  // toplevel_v2_minimap:clock_layer
    IF_SETHIDE(true, comp(1465, 27));  // toplevel_v2_minimap:telemetry
    IF_SETHIDE(script6430(int1), comp(1465, 21));  // toplevel_v2_minimap:home_teleport_layer
    stack(1);
    script21740();
    return;
}