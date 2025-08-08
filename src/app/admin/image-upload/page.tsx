
"use client";

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud, Trash2 } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const IMAGE_STORAGE_KEY = 'next-trade-uploaded-images';

interface UploadedImage {
  id: string;
  name: string;
  url: string;
}

export default function ImageUploadPage() {
  const { toast } = useToast();
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);

  useEffect(() => {
    const storedImages = localStorage.getItem(IMAGE_STORAGE_KEY);
    if (storedImages) {
      setUploadedImages(JSON.parse(storedImages));
    }
  }, []);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvent) => {
        const url = loadEvent.target?.result as string;
        const newImage: UploadedImage = {
          id: `img-${new Date().getTime()}`,
          name: file.name,
          url,
        };

        setUploadedImages(prevImages => {
          const updatedImages = [newImage, ...prevImages];
          localStorage.setItem(IMAGE_STORAGE_KEY, JSON.stringify(updatedImages));
          return updatedImages;
        });

        toast({
          title: 'Image Uploaded',
          description: `Successfully uploaded ${file.name}.`,
        });
      };
      reader.readAsDataURL(file);
    }
  }, [toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
  });

  const handleDeleteImage = (imageId: string) => {
    setUploadedImages(prevImages => {
      const updatedImages = prevImages.filter(img => img.id !== imageId);
      localStorage.setItem(IMAGE_STORAGE_KEY, JSON.stringify(updatedImages));
      toast({
        variant: 'destructive',
        title: 'Image Deleted',
        description: 'The image has been removed.',
      });
      return updatedImages;
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Image Upload</h1>

      <Card>
        <CardHeader>
          <CardTitle>Upload a New Image</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className={`flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-lg cursor-pointer transition-colors
              ${isDragActive ? 'border-primary bg-primary/10' : 'border-input hover:border-primary/50'}`}
          >
            <input {...getInputProps()} />
            <UploadCloud className="w-12 h-12 text-muted-foreground mb-4" />
            {isDragActive ? (
              <p className="text-lg font-semibold">Drop the image here ...</p>
            ) : (
              <>
                <p className="text-lg font-semibold">Drag & drop an image here, or click to select</p>
                <p className="text-sm text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Uploaded Image Gallery</CardTitle>
        </CardHeader>
        <CardContent>
          {uploadedImages.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {uploadedImages.map((image) => (
                <div key={image.id} className="relative group">
                  <Image
                    src={image.url}
                    alt={image.name}
                    width={200}
                    height={200}
                    className="rounded-lg object-cover aspect-square"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="icon">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently delete the image. This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDeleteImage(image.id)}>
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground">No images have been uploaded yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
