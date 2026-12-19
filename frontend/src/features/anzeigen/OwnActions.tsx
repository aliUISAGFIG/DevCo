import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Pencil, Archive, RotateCcw, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { api } from '@/api/endpoints';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';

import type { Anzeigenstatus } from '@/types/api';

type Aktion = 'close' | 'reactivate' | 'delete';

const dialogTexte = {
    close: {
        title: 'Anzeige schließen?',
        description: 'Die Anzeige verschwindet aus der öffentlichen Liste. Bestehende Unterhaltungen bleiben nutzbar.',
        button: 'Anzeige schließen',
        erfolg: 'Anzeige wurde geschlossen.',
    },

    reactivate: {
        title: 'Anzeige reaktivieren?',
        description: 'Die Anzeige wird wieder öffentlich sichtbar. Neue Anfragen sind wieder möglich.',
        button: 'Anzeige reaktivieren',
        erfolg: 'Anzeige wurde reaktiviert.',
    },

    delete: {
        title: 'Anzeige wirklich löschen?',
        description: 'Die Anzeige wird ausgeblendet und ist nicht mehr aufrufbar. Bestehende Nachrichten bleiben erhalten.',
        button: 'Anzeige löschen',
        erfolg: 'Anzeige wurde gelöscht.',
    },
};

export function OwnActions({
                               id,
                               status,
                               benutzerId,
                               redirect = false,
                           }: {
    id: number;
    status: Anzeigenstatus;
    benutzerId: number;
    redirect?: boolean;
}) {

    const [action, setAction] =
        useState<Aktion | null>(null);

    const client = useQueryClient();
    const navigate = useNavigate();

    const texte = dialogTexte[action ?? 'close'];

    const mutation = useMutation({

        mutationFn: ({
                         aktion,
                         kontoId,
                     }: {
            aktion: Aktion;
            kontoId: number;
        }) => {

            switch (aktion) {

                case 'close':
                    return api.closeAnzeige(id, kontoId);

                case 'reactivate':
                    return api.reactivateAnzeige(id, kontoId);

                case 'delete':
                    return api.deleteAnzeige(id, kontoId);
            }
        },

        onSuccess: async (_, { aktion }) => {

            await Promise.all([

                client.invalidateQueries({
                    queryKey: ['anzeigen'],
                }),

                client.invalidateQueries({
                    queryKey: ['profile'],
                }),

            ]);

            toast.success(dialogTexte[aktion].erfolg);

            setAction(null);

            if (aktion === 'delete' && redirect) {
                await navigate('/meine-anzeigen');
            }
        },

        onError: (e) => toast.error(e.message),
    });

    return (
        <>

            <div className="flex flex-wrap gap-2">

                <Button
                    variant="outline"
                    size="sm"
                    asChild
                >
                    <Link to={`/anzeigen/${id}/bearbeiten`}>
                        <Pencil />
                        Bearbeiten
                    </Link>
                </Button>

                {status === 'ACTIVE' ? (

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setAction('close')}
                    >
                        <Archive />
                        Schließen
                    </Button>

                ) : (

                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setAction('reactivate')}
                    >
                        <RotateCcw />
                        Reaktivieren
                    </Button>

                )}

                <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive"
                    onClick={() => setAction('delete')}
                >
                    <Trash2 />
                    Löschen
                </Button>

            </div>

            <Dialog
                open={action !== null}
                onOpenChange={(open) => {
                    if (!open && !mutation.isPending) {
                        setAction(null);
                    }
                }}
                title={texte.title}
                description={texte.description}
            >

                <div className="form-actions">

                    <Button
                        variant="outline"
                        disabled={mutation.isPending}
                        onClick={() => setAction(null)}
                    >
                        Abbrechen
                    </Button>

                    <Button
                        variant={
                            action === 'delete'
                                ? 'destructive'
                                : 'default'
                        }
                        disabled={mutation.isPending}
                        onClick={() => {

                            if (action) {

                                mutation.mutate({
                                    aktion: action,
                                    kontoId: benutzerId,
                                });

                            }
                        }}
                    >
                        {mutation.isPending
                            ? 'Wird gespeichert …'
                            : texte.button}
                    </Button>

                </div>

            </Dialog>

        </>
    );
}