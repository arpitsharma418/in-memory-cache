export class InMemoryCache{
    constructor(){
        this.cache = {};

        setTimeout(() => {
            this.cleanup();
        }, 60000);
    }

    set(key, value, ttl){
        const expiresAt = Date.now() + ttl;

        this.cache[key] = {
            value,
            expiresAt
        };
    }

    get(key){
        const item = this.cache[key];

        if(!item){
            return null;
        }
        if(Date.now() > item.expiresAt){
            delete this.cache[key];
            return null;
        }

        return item.value;
    }

    delete(key){
        delete this.cache[key];
    }

    cleanup(){
        const now = Date.now();

        for(const key in this.cache){
            if(this.cache[key].expiresAt <= now){
                delete this.cache[key];
            }
        }
    }

    size(){
        return Object.keys(this.cache).length;
    }
}