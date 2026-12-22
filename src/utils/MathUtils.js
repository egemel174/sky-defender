SD.MathUtils={distance:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),rand:(a,b)=>a+Math.random()*(b-a)};
