import {IProduct} from "@/src/types/product";
import {IEvent} from "@/src/types/event"

export interface EventActivity {
    id: string;
    event: IEvent;
    eventId: string;
    itemsContributed: IProduct[];
    itemsClaimed: IProduct[];

}