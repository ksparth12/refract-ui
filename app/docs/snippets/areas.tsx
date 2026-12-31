import { Button, Dialog, GlassProvider } from "refract-ui";

export default function Trips() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <GlassProvider backdrop="/coast.jpg" overlays="area" className="h-80 rounded-3xl">
        <Dialog
          title="Coast road"
          description="42 kilometers by the sea"
          trigger={<Button size="large">Open</Button>}
          actions={({ close }) => <Button onClick={close}>Close</Button>}
        />
      </GlassProvider>
      <GlassProvider backdrop="/maple.jpg" overlays="area" className="h-80 rounded-3xl">
        <Dialog
          title="Red maple"
          description="Best in late October"
          trigger={<Button size="large">Open</Button>}
          actions={({ close }) => <Button onClick={close}>Close</Button>}
        />
      </GlassProvider>
    </div>
  );
}
