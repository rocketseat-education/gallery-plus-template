import { toast } from "sonner";
import { api } from "../../../helpers/api";
import { useQueryClient } from "@tanstack/react-query";

export function usePhotoAlbums() {
  const queryClient = useQueryClient();
  async function managePhotoOnAlbum(photoId: string, albumsIds: string[]) {
    try {
      await api.put(`/photos/${photoId}/albums`, {
        albumsIds
      })

      await queryClient.invalidateQueries({ queryKey: ["photo", photoId] });
      await queryClient.invalidateQueries({ queryKey: ["photos"] });

      toast.success("Álbuns atualizados");

    } catch (error) {
      toast.error("Erro ao gerenciar álbuns da foto");
      throw error;
    }
  }

  return { managePhotoOnAlbum };
}