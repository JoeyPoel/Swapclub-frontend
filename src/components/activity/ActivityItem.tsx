import { ActivityListItem } from "@/src/hooks/useActivities";
import { EventActivityItem } from "@/src/components/activity/EventActivityItem"
import React from 'react';
import { JSX } from "react/jsx-runtime";

interface Props {
    item: ActivityListItem;
}

import { EventActivity } from "@/src/types/eventActivity";
import {PointActivityItem} from "@/src/components/activity/PointActivityItem";

function isEventActivity(item: ActivityListItem): item is EventActivity {
    return "eventId" in item;
}

export default function ActivityItem({ item }: Props): JSX.Element {

    console.log(isEventActivity(item));

    if (isEventActivity(item)) {
        return <EventActivityItem item={item} />;
    }

    return <PointActivityItem item={item} />;
}
