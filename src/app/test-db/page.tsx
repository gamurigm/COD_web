"use client";

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function Profiles() {
    const [profiles, setProfiles] = useState<any[] | null>(null);

    useEffect(() => {
        const fetchProfiles = async () => {
            const { data } = await supabase.from('profiles').select('*');
            setProfiles(data);
        };

        fetchProfiles();
    }, []);

    if (!profiles) return <pre>Cargando...</pre>;

    return <pre>{JSON.stringify(profiles, null, 2)}</pre>;
}
