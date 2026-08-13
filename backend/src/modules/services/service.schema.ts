import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument } from 'mongoose';

export type ServiceDocument = HydratedDocument<Service>;

export enum ServiceUnit {
  SQUARE_METER = 'SQUARE_METER',
  PIECE = 'PIECE',
}

@Schema({ timestamps: true, collection: 'services' })
export class Service extends Document {
  @Prop({ type: String, required: true })
  name: string;

  @Prop({
    type: String,
    enum: Object.values(ServiceUnit),
    required: true,
  })
  unit: ServiceUnit;

  @Prop({ type: Number, required: true })
  pricePerUnit: number;

  @Prop({ type: Boolean, default: true })
  isActive: boolean;
}

export const ServiceSchema = SchemaFactory.createForClass(Service);
